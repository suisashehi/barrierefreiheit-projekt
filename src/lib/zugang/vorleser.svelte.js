// Vorlese-Funktion (Text-to-Speech) für Menschen, die lieber hören als lesen:
// zum Beispiel bei Leseschwäche, müden Augen oder Deutsch als Zweitsprache.
// Blinde Menschen haben ihren eigenen Screenreader. Der hier ersetzt ihn nicht.
//
// So funktioniert es:
// 1. Wir sammeln alle sichtbaren Textblöcke im <main> (Überschriften, Absätze, Listenpunkte ...).
// 2. Wir starten beim ersten Block, der gerade im Bild ist ("ab hier vorlesen").
//    Ist Text markiert, lesen wir nur die Markierung.
// 3. Der aktuelle Block bekommt die Klasse .wird-vorgelesen (gelber Rahmen) und rollt ins Bild.

import { sprich, verstummen, kannSprechen } from '#lib/labor/sprache.js';
import { einstellungen } from './einstellungen.svelte.js';
import { ansagen } from './ansage.svelte.js';
import { t } from '#lib/i18n';

/** Sprache eines Blocks: das nächste lang-Attribut. Ein englisches Zitat auf der deutschen Seite klingt so englisch. */
export function spracheVon(el) {
	const lang = (el?.closest('[lang]')?.lang || document.documentElement.lang || 'de').slice(0, 2);
	return ['de', 'en', 'fr', 'sq'].includes(lang) ? lang : 'de';
}

const BLOECKE = 'h1, h2, h3, h4, p, li, dt, dd, figcaption, summary, th, td, legend, blockquote';

/** Text eines Elements ohne Deko (aria-hidden) und ohne Mehrfach-Leerzeichen */
export function lesetext(el) {
	const kopie = el.cloneNode(true);
	kopie.querySelectorAll('[aria-hidden="true"], .nicht-vorlesen').forEach((k) => k.remove());
	return kopie.textContent.replace(/\s+/g, ' ').trim();
}

function sichtbar(el) {
	if (el.closest('[aria-hidden="true"], [inert], [hidden], .nicht-vorlesen, dialog')) return false;
	// Die große Überschrift ist sichtbar als Deko gebaut. Der Text steht in einem sr-only-Teil.
	if (el.localName === 'h1') return true;
	return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
}

/** Alle lesbaren Textblöcke. Auch der Screenreader-Simulator benutzt das (dann mit der ganzen Seite). */
export function sammeln(wurzel = document.querySelector('main') ?? document.body) {
	const alle = [...wurzel.querySelectorAll(BLOECKE)].filter(sichtbar);
	// Nur die innersten Blöcke: Ein <li> mit einem <p> darin wird nicht doppelt gelesen.
	return alle.filter((el) => !alle.some((k) => k !== el && el.contains(k)) && lesetext(el));
}

class Vorleser {
	laeuft = $state(false);
	pausiert = $state(false);
	index = $state(0);
	anzahl = $state(0);
	text = $state('');
	#bloecke = [];
	#lauf = 0;
	#markiert = null;
	#nurMarkierung = false;

	get moeglich() {
		return typeof document !== 'undefined' && kannSprechen(spracheVon(document.body));
	}

	/** Startet beim ersten Block im Bild oder bei markiertem Text. */
	start() {
		if (!kannSprechen(spracheVon(document.body))) {
			ansagen(t('vorlesen.keinBrowser'));
			return;
		}
		const auswahl = window.getSelection()?.toString().trim();
		if (auswahl) {
			this.#nurMarkierung = true;
			const anker = window.getSelection()?.anchorNode;
			this.#bloecke = [{ text: auswahl, el: null, lang: spracheVon(anker?.parentElement) }];
		} else {
			this.#nurMarkierung = false;
			this.#bloecke = sammeln().map((el) => ({ el, text: lesetext(el), lang: spracheVon(el) }));
		}
		this.anzahl = this.#bloecke.length;
		if (!this.anzahl) return;
		const kopf = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
		const erster = this.#bloecke.findIndex(
			(b) => b.el && b.el.getBoundingClientRect().bottom > Math.max(kopf, 0) + 8
		);
		this.index = this.#nurMarkierung ? 0 : Math.max(0, erster);
		this.laeuft = true;
		this.pausiert = false;
		ansagen(this.#nurMarkierung ? t('vorlesen.markiert') : t('vorlesen.gestartet'));
		this.#weiterLesen();
	}

	async #weiterLesen() {
		const lauf = ++this.#lauf;
		verstummen();
		while (this.index < this.#bloecke.length) {
			const block = this.#bloecke[this.index];
			this.#markieren(block.el);
			this.text = block.text;
			const geklappt = await sprich(
				block.text,
				einstellungen.tempo,
				block.lang,
				einstellungen.stimme
			);
			if (lauf !== this.#lauf) return; // gestoppt, pausiert oder gesprungen
			if (!geklappt) {
				// Die Stimme hat nicht gesprochen (zum Beispiel keine Sprachausgabe installiert).
				// Wir hören auf, statt still durch alle Absätze zu rasen.
				this.stopp();
				ansagen(t('vorlesen.gehtNicht'), true);
				return;
			}
			this.index++;
		}
		this.stopp();
	}

	#markieren(el) {
		this.#markiert?.classList.remove('wird-vorgelesen');
		this.#markiert = el;
		if (!el) return;
		el.classList.add('wird-vorgelesen');
		const r = el.getBoundingClientRect();
		if (r.top < 90 || r.bottom > innerHeight - 140) {
			el.scrollIntoView({
				block: 'center',
				behavior: einstellungen.bewegungErlaubt ? 'smooth' : 'auto'
			});
		}
	}

	pause() {
		if (!this.laeuft) return;
		this.pausiert = true;
		this.#lauf++;
		verstummen();
	}

	weiter() {
		if (!this.laeuft) return;
		this.pausiert = false;
		this.#weiterLesen();
	}

	springen(richtung) {
		if (!this.laeuft) return;
		this.index = Math.max(0, Math.min(this.#bloecke.length - 1, this.index + richtung));
		this.pausiert = false;
		this.#weiterLesen();
	}

	/** Stimme oder Tempo geändert: den aktuellen Absatz gleich neu lesen, damit man den Unterschied hört */
	neuStarten() {
		if (this.laeuft && !this.pausiert) this.#weiterLesen();
	}

	umschalten() {
		if (!this.laeuft) this.start();
		else if (this.pausiert) this.weiter();
		else this.pause();
	}

	stopp() {
		this.#lauf++;
		verstummen();
		this.#markiert?.classList.remove('wird-vorgelesen');
		this.#markiert = null;
		if (this.laeuft) ansagen(t('vorlesen.beendet'));
		this.laeuft = false;
		this.pausiert = false;
		this.text = '';
	}
}

export const vorleser = new Vorleser();
