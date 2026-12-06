// Unser eigener kleiner Accessibility-Checker.
// Jede Regel gehört zu einem Erfolgskriterium der WCAG 2.2.
// Wie bei Lighthouse hat jede Regel ein Gewicht. Daraus berechnen wir Punkte von 0 bis 100.
//
// Wichtig: Automatische Tests finden nur einen Teil der Probleme.
// Ob ein Alt-Text sinnvoll ist oder ob die Seite logisch aufgebaut ist, kann nur ein Mensch prüfen.

import { kontrast, hintergrundVon, zuRgb, deckkraftVon } from './farbe.js';
import { nameVon, rolleVon, versteckt, sichtbar, nurFuerScreenreader, textAus } from './zugang.js';
import { tabReihenfolge, nurMitMaus } from './tastatur.js';

const DATEINAME = /\.(png|jpe?g|gif|svg|webp|avif)$/i;
const SCHLECHTE_ALTS = new Set(['bild', 'image', 'foto', 'grafik', 'img', 'picture', 'banner']);
const SCHLECHTE_LINKS = new Set([
	'hier',
	'hier klicken',
	'klick hier',
	'mehr',
	'mehr...',
	'mehr …',
	'weiter',
	'link',
	'details',
	'mehr erfahren',
	'lesen'
]);

/** Alle sichtbaren Elemente, die zum Accessibility Tree gehören. */
function alle(root, selektor) {
	return [...root.querySelectorAll(selektor)].filter((el) => !versteckt(el));
}

export const REGELN = [
	{
		id: 'seitentitel',
		titel: 'Die Seite hat einen sinnvollen Titel',
		wcag: '2.4.2',
		stufe: 'A',
		gewicht: 3,
		warum:
			'Der Titel ist das Erste, was ein Screenreader beim Öffnen vorliest. Mit vielen Tabs findet man die Seite nur über den Titel.',
		fix: 'Setze in <svelte:head> einen <title>, der sagt, was auf der Seite ist.',
		pruefe() {
			const titel = document.title.trim();
			if (titel.length < 6 || /^(home|start|index|seite|untitled)$/i.test(titel)) {
				return [{ el: null, notiz: `Titel ist "${titel || 'leer'}"` }];
			}
			return [];
		}
	},
	{
		id: 'sprache',
		titel: 'Die Sprache der Seite ist angegeben',
		wcag: '3.1.1',
		stufe: 'A',
		gewicht: 7,
		warum:
			'Ohne lang-Attribut liest der Screenreader deutschen Text vielleicht mit englischer Aussprache vor.',
		fix: 'Schreibe <html lang="de"> in die Datei app.html.',
		pruefe() {
			return document.documentElement.lang ? [] : [{ el: null, notiz: 'lang fehlt im <html>' }];
		}
	},
	{
		id: 'bild-alt',
		titel: 'Bilder haben einen Alternativtext',
		wcag: '1.1.1',
		stufe: 'A',
		gewicht: 10,
		warum:
			'Screenreader können Bilder nicht sehen. Ohne alt lesen sie oft den Dateinamen vor, zum Beispiel "plakat-01.svg".',
		fix: 'Jedes <img> braucht alt. Wichtige Bilder bekommen eine kurze Beschreibung. Deko-Bilder bekommen alt="".',
		pruefe(root) {
			const treffer = [];
			for (const img of alle(root, 'img')) {
				const alt = img.getAttribute('alt');
				const datei = img.getAttribute('src')?.split('/').pop();
				if (alt === null) treffer.push({ el: img, notiz: `kein alt, Datei ${datei}` });
				else if (DATEINAME.test(alt.trim()) || SCHLECHTE_ALTS.has(alt.trim().toLowerCase())) {
					treffer.push({ el: img, notiz: `alt="${alt}" beschreibt nichts` });
				}
			}
			for (const el of alle(root, '[role="img"]')) {
				if (!nameVon(el).name) treffer.push({ el, notiz: 'role="img" ohne Namen' });
			}
			return treffer;
		}
	},
	{
		id: 'formular-label',
		titel: 'Formularfelder haben ein Label',
		wcag: '3.3.2',
		stufe: 'A',
		gewicht: 10,
		warum:
			'Ein Platzhalter ist kein Label. Er verschwindet beim Tippen, ist oft zu hell und manche Screenreader lesen ihn nicht vor.',
		fix: 'Verbinde jedes Feld mit einem <label for="id">. Der Platzhalter darf zusätzlich ein Beispiel zeigen.',
		pruefe(root) {
			const felder = alle(root, 'input, select, textarea').filter(
				(el) => !['hidden', 'submit', 'button', 'reset', 'image'].includes(el.type)
			);
			return felder
				.map((el) => ({ el, info: nameVon(el) }))
				.filter(({ info }) => !info.name || info.quelle === 'placeholder')
				.map(({ el, info }) => ({
					el,
					notiz: info.quelle === 'placeholder' ? `nur Platzhalter "${info.name}"` : 'kein Name'
				}));
		}
	},
	{
		id: 'name',
		titel: 'Links und Tasten haben einen Namen',
		wcag: '4.1.2',
		stufe: 'A',
		gewicht: 10,
		warum:
			'Eine Taste nur mit Icon klingt im Screenreader wie "Taste". Niemand weiß, was sie macht.',
		fix: 'Gib Icon-Tasten einen Text, z. B. mit einer versteckten <span class="sr-only"> oder mit aria-label.',
		pruefe(root) {
			const selektor =
				'a[href], button, [role="button"], [role="link"], [role="tab"], [role="checkbox"]';
			return alle(root, selektor)
				.filter((el) => !nameVon(el).name)
				.map((el) => ({ el, notiz: `${rolleVon(el)} ohne Namen` }));
		}
	},
	{
		id: 'tastatur',
		titel: 'Alles geht auch mit der Tastatur',
		wcag: '2.1.1',
		stufe: 'A',
		gewicht: 10,
		warum:
			'Viele Menschen nutzen keine Maus: blinde Menschen, Menschen mit Zittern in der Hand, Profis mit Shortcuts. Ein <div> mit onclick erreichen sie nie.',
		fix: 'Nimm <button> für Aktionen und <a href> für Links. Die können Fokus, Enter und Leertaste schon von selbst.',
		pruefe(root) {
			const treffer = nurMitMaus(root).map((el) => ({
				el,
				notiz: 'klickbar, aber nicht mit Tab erreichbar'
			}));
			for (const el of alle(root, '[role="button"], [role="link"], [role="checkbox"]')) {
				if (el.tabIndex < 0)
					treffer.push({ el, notiz: `role="${el.getAttribute('role')}" ohne tabindex` });
			}
			return treffer;
		}
	},
	{
		id: 'fokus-sichtbar',
		titel: 'Der Fokus ist sichtbar',
		wcag: '2.4.7',
		stufe: 'AA',
		gewicht: 7,
		warum:
			'Ohne Fokus-Rahmen sieht man mit der Tastatur nicht, wo man gerade ist. Das ist wie eine Maus ohne Zeiger.',
		fix: 'Lösche "outline: none". Gestalte den Fokus lieber selbst mit :focus-visible.',
		pruefe(root) {
			return fokusEntfernt(root).map((el) => ({ el, notiz: 'outline wird bei :focus entfernt' }));
		}
	},
	{
		id: 'tabindex',
		titel: 'Kein positiver tabindex',
		wcag: '2.4.3',
		stufe: 'A',
		gewicht: 3,
		warum:
			'tabindex="1" holt ein Element an den Anfang der Tab-Reihenfolge. Die Reihenfolge passt dann nicht mehr zur Seite.',
		fix: 'Nur tabindex="0" (fokussierbar machen) oder tabindex="-1" (nur per Code fokussieren) benutzen.',
		pruefe(root) {
			return alle(root, '[tabindex]')
				.filter((el) => el.tabIndex > 0)
				.map((el) => ({ el, notiz: `tabindex="${el.getAttribute('tabindex')}"` }));
		}
	},
	{
		id: 'sprunglink',
		titel: 'Es gibt einen Link "Zum Inhalt springen"',
		wcag: '2.4.1',
		stufe: 'A',
		gewicht: 3,
		warum: 'Ohne Sprunglink muss man auf jeder Seite zuerst durch das ganze Menü tabben.',
		fix: 'Erster Link der Seite: <a href="#inhalt">Zum Inhalt springen</a>, sichtbar sobald er Fokus hat.',
		pruefe(root) {
			const erster = tabReihenfolge(root)[0];
			const ziel = erster?.getAttribute('href')?.startsWith('#')
				? document.getElementById(erster.getAttribute('href').slice(1))
				: null;
			return ziel ? [] : [{ el: erster ?? null, notiz: 'erstes Element ist kein Sprunglink' }];
		}
	},
	{
		id: 'landmarks',
		titel: 'Die Seite hat Bereiche (Landmarks)',
		wcag: '1.3.1',
		stufe: 'A',
		gewicht: 3,
		warum:
			'Screenreader springen mit einer Taste zu header, nav, main und footer. Mit lauter <div> gibt es diese Sprungziele nicht.',
		fix: 'Baue die Seite mit <header>, <nav>, <main> und <footer>.',
		pruefe(root) {
			const rollen = new Set([...root.querySelectorAll('*')].map((el) => rolleVon(el)));
			const fehlt = [
				['main', '<main>'],
				['navigation', '<nav>'],
				['banner', '<header>'],
				['contentinfo', '<footer>']
			].filter(([rolle]) => !rollen.has(rolle));
			return fehlt.map(([, tag]) => ({ el: null, notiz: `${tag} fehlt` }));
		}
	},
	{
		id: 'ueberschriften',
		titel: 'Überschriften sind sinnvoll geordnet',
		wcag: '1.3.1',
		stufe: 'A',
		gewicht: 3,
		warum:
			'Viele blinde Menschen springen von Überschrift zu Überschrift, wie bei einem Inhaltsverzeichnis. Große fette <div> sind keine Überschriften.',
		fix: 'Genau ein <h1>. Danach <h2>, <h3> ohne Ebenen zu überspringen.',
		pruefe(root) {
			const liste = alle(root, 'h1, h2, h3, h4, h5, h6, [role="heading"]');
			const treffer = [];
			const h1 = liste.filter((el) => ebeneVon(el) === 1);
			if (h1.length !== 1)
				treffer.push({ el: h1[1] ?? null, notiz: `${h1.length} x <h1> statt genau 1` });
			let vorher = 0;
			for (const el of liste) {
				const ebene = ebeneVon(el);
				if (vorher && ebene > vorher + 1)
					treffer.push({ el, notiz: `springt von h${vorher} auf h${ebene}` });
				if (!textAus(el)) treffer.push({ el, notiz: 'leere Überschrift' });
				vorher = ebene;
			}
			return treffer;
		}
	},
	{
		id: 'linktext',
		titel: 'Linktexte sagen, wohin sie führen',
		wcag: '2.4.4',
		stufe: 'A',
		gewicht: 3,
		warum:
			'Screenreader können alle Links als Liste anzeigen. Zehnmal "mehr..." hilft dort niemandem.',
		fix: 'Schreibe das Ziel in den Link, z. B. "Tickets für Nachtzug nach Durrës".',
		pruefe(root) {
			return alle(root, 'a[href]')
				.filter((el) => SCHLECHTE_LINKS.has(nameVon(el).name.toLowerCase()))
				.map((el) => ({ el, notiz: `Linktext "${nameVon(el).name}"` }));
		}
	},
	{
		id: 'kontrast',
		titel: 'Text hat genug Kontrast',
		wcag: '1.4.3',
		stufe: 'AA',
		gewicht: 7,
		warum:
			'Hellgrauer Text ist mit Sehschwäche, im Alter oder in der Sonne am Handy kaum lesbar. Das ist der häufigste Fehler im Web.',
		fix: 'Normaler Text braucht 4.5:1, großer Text (ab 24 px oder 18.7 px fett) braucht 3:1.',
		pruefe(root) {
			return kontrastFehler(root);
		}
	},
	{
		id: 'zielgroesse',
		titel: 'Klickflächen sind mindestens 24 x 24 Pixel groß',
		wcag: '2.5.8',
		stufe: 'AA',
		gewicht: 3,
		warum: 'Neu in WCAG 2.2. Kleine Ziele trifft man mit zitternder Hand oder am Handy kaum.',
		fix: 'Gib Tasten genug padding oder eine min-width und min-height von 24 px (besser 44 px).',
		pruefe(root) {
			const ziele = alle(root, 'a[href], button, input, select, [role="button"], [tabindex="0"]');
			const treffer = [];
			for (const el of ziele) {
				if (!sichtbar(el) || nurFuerScreenreader(el)) continue;
				if (el.localName === 'a' && imFliesstext(el)) continue; // Links im Satz sind ausgenommen
				let r = el.getBoundingClientRect();
				// Bei Checkboxen zählt das Label mit, weil man auch darauf klicken kann.
				if (['checkbox', 'radio'].includes(el.type) && el.labels?.[0])
					r = el.labels[0].getBoundingClientRect();
				if (r.width < 24 || r.height < 24) {
					treffer.push({ el, notiz: `${Math.round(r.width)} x ${Math.round(r.height)} px` });
				}
			}
			for (const el of nurMitMaus(root)) {
				const r = el.getBoundingClientRect();
				if (r.width < 24 || r.height < 24) {
					treffer.push({ el, notiz: `${Math.round(r.width)} x ${Math.round(r.height)} px` });
				}
			}
			return treffer;
		}
	},
	{
		id: 'bewegung',
		titel: 'Nichts bewegt sich endlos',
		wcag: '2.2.2',
		stufe: 'A',
		gewicht: 7,
		warum:
			'Laufschrift und Blinken lenken ab. Für Menschen mit ADHS oder Epilepsie kann das ein echtes Problem sein.',
		fix: 'Keine Endlos-Animationen. Wenn doch, dann mit Pause-Taste und nur ohne prefers-reduced-motion.',
		pruefe(root) {
			if (!document.getAnimations) return [];
			const treffer = [];
			for (const animation of document.getAnimations()) {
				const ziel = animation.effect?.target;
				if (!ziel || !root.contains(ziel) || animation.playState !== 'running') continue;
				if (animation.effect.getComputedTiming().iterations === Infinity) {
					treffer.push({ el: ziel, notiz: 'Animation läuft endlos' });
				}
			}
			return treffer;
		}
	}
];

/** Überschrift-Ebene aus h1-h6 oder aria-level. */
function ebeneVon(el) {
	return Number(el.getAttribute('aria-level')) || Number(el.localName.slice(1)) || 2;
}

/** Steht ein Link mitten in einem Satz? Dann gilt die Mindestgröße nicht. */
function imFliesstext(link) {
	const eltern = link.parentElement;
	return (
		getComputedStyle(link).display === 'inline' &&
		eltern &&
		textAus(eltern).length > textAus(link).length + 10
	);
}

/**
 * Prüft den Kontrast von jedem Element, das direkt Text enthält.
 * Vordergrund: color (mit opacity). Hintergrund: siehe hintergrundVon().
 */
function kontrastFehler(root) {
	const treffer = [];
	for (const el of root.querySelectorAll('*')) {
		const hatText = [...el.childNodes].some((k) => k.nodeType === Node.TEXT_NODE && k.data.trim());
		if (!hatText || !sichtbar(el) || versteckt(el) || nurFuerScreenreader(el)) continue;
		if (el.closest(':disabled, [aria-disabled="true"]')) continue; // deaktivierte Elemente sind ausgenommen

		const stil = getComputedStyle(el);
		const hinten = hintergrundVon(el);
		if (!hinten) continue;

		const farbe = zuRgb(stil.color);
		const vorne = [...farbe.slice(0, 3), farbe[3] * deckkraftVon(el)];
		const verhaeltnis = kontrast(mischenSicher(vorne, hinten), hinten);

		const groesse = parseFloat(stil.fontSize);
		const fett = Number(stil.fontWeight) >= 700;
		const gross = groesse >= 24 || (fett && groesse >= 18.66);
		const minimum = gross ? 3 : 4.5;

		if (verhaeltnis < minimum - 0.01) {
			treffer.push({ el, notiz: `${verhaeltnis.toFixed(2)}:1, nötig ${minimum}:1` });
		}
	}
	return treffer;
}

function mischenSicher(vorne, hinten) {
	const a = vorne[3];
	return [0, 1, 2].map((i) => vorne[i] * a + hinten[i] * (1 - a));
}

/**
 * Sucht CSS-Regeln wie ":focus { outline: none }" in allen Stylesheets
 * und prüft, welche Elemente auf unserer Seite davon betroffen sind.
 * Wir lesen dafür das CSSOM (document.styleSheets), so wie die DevTools.
 */
function fokusEntfernt(root) {
	const selektoren = [];

	function durchsuche(regeln, eltern = '') {
		for (const regel of regeln) {
			// @media und andere Gruppen: einfach hineingehen
			if (!regel.selectorText && regel.cssRules) {
				durchsuche(regel.cssRules, eltern);
				continue;
			}
			if (!regel.selectorText) continue;

			// Verschachteltes CSS (&:focus) auflösen
			const selektor = eltern
				? regel.selectorText.includes('&')
					? regel.selectorText.replaceAll('&', eltern)
					: `${eltern} ${regel.selectorText}`
				: regel.selectorText;

			const s = regel.style;
			const entfernt =
				s &&
				(s.outlineStyle === 'none' ||
					s.outlineWidth === '0px' ||
					s.outlineWidth === '0' ||
					/^(none|0)\b/.test(s.outline || ''));
			// Wer outline entfernt, aber z. B. einen box-shadow als Ersatz setzt, ist okay.
			const ersatz = s && ((s.boxShadow && s.boxShadow !== 'none') || s.borderColor);

			if (
				entfernt &&
				!ersatz &&
				/:focus(?!-within)/.test(selektor) &&
				!selektor.includes(':not(:focus-visible)')
			) {
				selektoren.push(selektor);
			}
			if (regel.cssRules?.length) durchsuche(regel.cssRules, selektor);
		}
	}

	for (const blatt of document.styleSheets) {
		try {
			durchsuche(blatt.cssRules);
		} catch {
			// Fremde Stylesheets (anderer Server) darf JavaScript nicht lesen.
		}
	}

	const betroffen = new Set();
	const fokusierbar = new Set(tabReihenfolge(root));
	for (const selektor of selektoren) {
		// Aus ".vorher *:focus" wird ".vorher *". Dann schauen wir, wer gemeint ist.
		// Steht :focus allein (".vorher :focus"), wird daraus "*", sonst fällt es einfach weg.
		let ohneFokus = selektor
			.replace(/(^|[\s>+~(,]):focus(-visible)?/g, '$1*')
			.replace(/:focus(-visible)?/g, '')
			.trim();
		if (!ohneFokus || /[>+~]$/.test(ohneFokus)) ohneFokus += '*';
		try {
			for (const el of root.querySelectorAll(ohneFokus)) if (fokusierbar.has(el)) betroffen.add(el);
		} catch {
			// Selektor, den querySelectorAll nicht versteht: überspringen
		}
	}
	return [...betroffen];
}

/** Führt alle Regeln aus und berechnet die Punkte. */
export function pruefen(root) {
	const ergebnisse = REGELN.map((regel) => {
		let treffer = [];
		try {
			treffer = regel.pruefe(root);
		} catch (fehler) {
			console.warn(`Regel ${regel.id} ist abgestürzt`, fehler);
		}
		return { ...regel, treffer, bestanden: treffer.length === 0 };
	});

	const gesamt = ergebnisse.reduce((summe, r) => summe + r.gewicht, 0);
	const erreicht = ergebnisse.filter((r) => r.bestanden).reduce((summe, r) => summe + r.gewicht, 0);

	return {
		punkte: Math.round((erreicht / gesamt) * 100),
		ergebnisse,
		verletzt: ergebnisse.filter((r) => !r.bestanden).length
	};
}
