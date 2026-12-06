<!--
  Screenreader-Simulator: Bildschirm schwarz, nur Tastatur und Sprache. So erleben Sehende,
  wie viele blinde Menschen das Web benutzen (der "Bildschirmvorhang" von VoiceOver und NVDA).
  - Bei jedem Fokus sagt er Name, Rolle, Zustand und Beschreibung (beschreiben.js).
  - Schnelltasten wie bei NVDA: H Überschrift, D Bereich (Landmark), K Link. Mit Shift rückwärts.
    Pfeil runter und hoch lesen den nächsten oder vorigen Textblock (wie der Lesemodus).
    In Feldern, Tabs, Reglern und Auswahllisten gelten die Tasten normal (wie der Fokusmodus).
  - Live-Bereiche (aria-live, role="status") liest er auch vor, nach dem aktuellen Satz.
  - Strg macht still, Escape oder R beenden. Der Vorhang lässt sich abschalten: Dann sieht man mit,
    wohin der "Lesecursor" springt.
  - Ohne Sprachausgabe steht alles als Text in der Tafel unten.
  Barrierefreiheit:
  - Die Tafel ist ein Bereich mit echten Tasten. Der Mitlese-Text ist aria-hidden:
    Wer einen echten Screenreader hat, hört sonst alles doppelt.
  - Nicht gespeichert (simulator.svelte.js). Nach dem Neuladen ist alles wieder normal.
-->
<script>
	import { t } from '#lib/i18n';
	import { versteckt, rolleVon } from '#lib/labor/zugang.js';
	import { kannSprechen, sprich, verstummen } from '#lib/labor/sprache.js';
	import { beschreiben, verbinden } from './beschreiben.js';
	import { simulator } from './simulator.svelte.js';
	import { einstellungen } from './einstellungen.svelte.js';
	import { vorleser, sammeln, lesetext, spracheVon } from './vorleser.svelte.js';
	import { ansagen } from './ansage.svelte.js';

	let verlauf = $state([]);
	let stimme = $state(true);
	let tafel = $state();
	let zaehler = 0;
	let cursor = null;
	let letzterDialog = null;

	// ===== Sprechen: Neues unterbricht. Live-Bereiche warten, bis der Satz fertig ist. =====
	let warteschlange = [];
	let lauf = 0;
	let spricht = false;

	function zeigen(text) {
		verlauf = [...verlauf.slice(-2), { text, n: ++zaehler }];
	}

	async function abarbeiten(meinLauf) {
		spricht = true;
		while (warteschlange.length && meinLauf === lauf) {
			const { text, lang } = warteschlange.shift();
			zeigen(text);
			if (stimme) await sprich(text, einstellungen.tempo, lang, einstellungen.stimme);
		}
		if (meinLauf === lauf) spricht = false;
	}

	function still() {
		warteschlange = [];
		lauf++;
		spricht = false;
		verstummen();
	}

	function sagen(text, { lang = spracheVon(document.body), warten = false } = {}) {
		if (!text) return;
		if (!warten) still();
		warteschlange.push({ text, lang });
		if (!spricht) abarbeiten(lauf);
	}

	// ===== Was gesagt wird =====
	const imSimulator = (el) => tafel?.contains(el);

	function fokusText(el) {
		const info = beschreiben(el, { mitBeschreibung: true });
		let text = info.sprechtext;
		// Neu in einem Dialog: zuerst seinen Namen sagen (wie echte Screenreader)
		const dialog = el.closest('dialog, [role="dialog"], [role="alertdialog"]');
		if (dialog && dialog !== letzterDialog) {
			const d = beschreiben(dialog);
			text = verbinden([d.name, d.rolle, text]);
		}
		letzterDialog = dialog;
		return text;
	}

	function blockText(el) {
		if (/^h[1-6]$/.test(el.localName)) return beschreiben(el).sprechtext;
		return lesetext(el);
	}

	// ===== Schnelltasten =====
	const AUSWAHL = {
		h: 'h1, h2, h3, h4, h5, h6, [role="heading"]',
		d: 'header, nav, main, aside, footer, section[aria-labelledby], section[aria-label], form[aria-label], form[aria-labelledby], [role="region"], [role="navigation"], [role="main"], [role="banner"], [role="contentinfo"], [role="complementary"], [role="search"]',
		k: 'a[href]'
	};
	const KEIN = { h: 'keineUeberschrift', d: 'keinBereich', k: 'keinLink' };
	// Hier tippt man oder bedient selbst mit Pfeilen: Die Schnelltasten bleiben dann normal
	const FELD =
		'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"]), textarea, select, [contenteditable="true"], [role="combobox"], [role="slider"], [role="tab"], [role="tablist"], [role="listbox"], [role="radiogroup"], [role="radio"], [role="menu"], [role="grid"]';

	/** Ab wo geht es weiter? Die letzte Stelle auf der Seite (nie die Tafel vom Simulator selbst). */
	function bezug() {
		if (cursor?.isConnected) return cursor;
		const aktiv = document.activeElement;
		return aktiv && aktiv !== document.body && !imSimulator(aktiv) ? aktiv : null;
	}

	function nachfolger(liste, rueckwaerts) {
		const ref = bezug();
		if (!ref) return rueckwaerts ? liste.at(-1) : liste[0];
		if (rueckwaerts) {
			return liste.findLast(
				(el) =>
					ref.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING && !el.contains(ref)
			);
		}
		return liste.find(
			(el) =>
				el !== ref &&
				ref.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING &&
				!el.contains(ref)
		);
	}

	function hinFokus(el) {
		if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) {
			// Nur für den Simulator fokussierbar machen, danach wieder weg
			el.setAttribute('tabindex', '-1');
			el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true });
		}
		el.focus({ preventScroll: true });
		el.scrollIntoView({ block: 'center', behavior: 'auto' });
	}

	function springen(art, rueckwaerts) {
		const liste = [...document.querySelectorAll(AUSWAHL[art])].filter(
			(el) =>
				!versteckt(el) &&
				!imSimulator(el) &&
				(art !== 'd' || rolleVon(el)) &&
				(art === 'h' || el.getClientRects().length > 0)
		);
		const ziel = nachfolger(liste, rueckwaerts);
		if (!ziel) {
			sagen(t(`screenreader.${KEIN[art]}`));
			return;
		}
		markieren(null);
		hinFokus(ziel);
	}

	function markieren(el) {
		cursor?.classList.remove('sr-cursor');
		cursor = el;
		el?.classList.add('sr-cursor');
	}

	function lesen(richtung) {
		const bloecke = sammeln(document.body).filter((el) => !imSimulator(el));
		const ziel = nachfolger(bloecke, richtung < 0);
		if (!ziel) {
			sagen(t(richtung < 0 ? 'screenreader.seitenAnfang' : 'screenreader.seitenEnde'));
			return;
		}
		markieren(ziel);
		ziel.scrollIntoView({ block: 'center', behavior: 'auto' });
		// Der nächste Tab geht ab hier weiter (wie bei echten Screenreadern)
		window.getSelection()?.collapse(ziel, 0);
		sagen(blockText(ziel), { lang: spracheVon(ziel) });
	}

	function beenden() {
		simulator.an = false;
	}

	// ===== An und aus =====
	$effect(() => {
		if (!simulator.an) return;
		stimme = kannSprechen(spracheVon(document.body));
		if (vorleser.laeuft) vorleser.stopp();
		verlauf = [];
		letzterDialog = null;
		// Kurz warten: Schließt sich gerade das Cockpit oder die Befehle, springt der Fokus zurück.
		// Dieser Sprung soll die Begrüßung nicht unterbrechen.
		const ruhigBis = performance.now() + 250;
		const begruessung = setTimeout(() => sagen(t('screenreader.intro')), 200);

		// Schnelltasten: in der Capture-Phase, damit sie vor den Tastenkürzeln der Seite kommen
		const vorher = (e) => {
			if (e.key === 'Control') {
				still();
				return;
			}
			if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
			if (document.querySelector('dialog[open]')) return;
			if (e.target.closest?.(FELD)) return;
			const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			let tun = null;
			if (k === 'h' || k === 'd' || k === 'k') tun = () => springen(k, e.shiftKey);
			else if (k === 'ArrowDown') tun = () => lesen(1);
			else if (k === 'ArrowUp') tun = () => lesen(-1);
			if (!tun) return;
			e.preventDefault();
			e.stopImmediatePropagation();
			tun();
		};
		// Escape zuletzt: Ein offener Dialog, ein Menü oder das Vorlesen schließen zuerst sich selbst
		const nachher = (e) => {
			if (e.key !== 'Escape' || e.defaultPrevented) return;
			if (document.querySelector('dialog[open]') || vorleser.laeuft) return;
			e.preventDefault();
			beenden();
		};
		const fokus = (e) => {
			const el = e.target;
			if (!(el instanceof Element) || el === document.body) return;
			if (!imSimulator(el)) {
				if (el !== cursor) markieren(null);
				cursor = el;
			}
			if (performance.now() < ruhigBis) return;
			sagen(fokusText(el), { lang: spracheVon(el) });
		};

		// Live-Bereiche mithören (aria-live, role="status", role="alert")
		const LIVE =
			'[aria-live]:not([aria-live="off"]), [role="status"], [role="alert"], [role="log"]';
		let gesagt = new WeakMap();
		const beobachter = new MutationObserver((liste) => {
			const bereiche = [];
			for (const m of liste) {
				const knoten = m.target.nodeType === Node.ELEMENT_NODE ? m.target : m.target.parentElement;
				const bereich = knoten?.closest?.(LIVE);
				if (bereich && !imSimulator(bereich) && !bereiche.includes(bereich)) bereiche.push(bereich);
			}
			for (const b of bereiche) {
				const text = b.textContent.replace(/\s+/g, ' ').trim();
				if (!text || gesagt.get(b) === text) continue;
				gesagt.set(b, text);
				const dringend =
					b.getAttribute('aria-live') === 'assertive' || b.getAttribute('role') === 'alert';
				sagen(text, { lang: spracheVon(b), warten: !dringend });
				// Derselbe Text darf später noch einmal kommen (Ansage leert erst und setzt dann neu)
				setTimeout(() => gesagt.delete(b), 1500);
			}
		});
		beobachter.observe(document.body, { subtree: true, childList: true, characterData: true });

		window.addEventListener('keydown', vorher, true);
		window.addEventListener('keydown', nachher);
		document.addEventListener('focusin', fokus);
		return () => {
			clearTimeout(begruessung);
			window.removeEventListener('keydown', vorher, true);
			window.removeEventListener('keydown', nachher);
			document.removeEventListener('focusin', fokus);
			beobachter.disconnect();
			markieren(null);
			still();
			ansagen(t('screenreader.ende'));
		};
	});

	// Mehr Platz unten beim Scrollen, damit die Tafel kein fokussiertes Element verdeckt (WCAG 2.4.11)
	$effect(() => {
		if (!simulator.an || !tafel) return;
		const html = document.documentElement;
		const vorher = html.style.scrollPaddingBottom;
		const setzen = () =>
			(html.style.scrollPaddingBottom = `calc(${vorher || '0px'} + ${tafel.offsetHeight + 24}px)`);
		const beobachter = new ResizeObserver(setzen);
		beobachter.observe(tafel);
		setzen();
		return () => {
			beobachter.disconnect();
			html.style.scrollPaddingBottom = vorher;
		};
	});

	/** Hängt direkt im <body>: über allem, unabhängig von Kopf oder Labor-Leiste */
	function zumBody(el) {
		document.body.append(el);
		return () => el.remove();
	}
</script>

{#if simulator.an}
	<div class="sim" {@attach zumBody}>
		{#if simulator.vorhang}
			<div class="vorhang" aria-hidden="true">
				<div class="vorhang-text">
					<svg viewBox="0 0 48 32" class="auge">
						<path d="M4 16c6-8 12-12 20-12s14 4 20 12c-6 8-12 12-20 12S10 24 4 16Z" />
						<path d="M8 28 40 4" />
					</svg>
					<p>{t('screenreader.vorhangText')}</p>
				</div>
			</div>
		{/if}
		<section bind:this={tafel} class="tafel feld-tusche" aria-label={t('screenreader.name')}>
			<div class="kopfzeile">
				<p class="titel">
					<span class="punkt" aria-hidden="true"></span>
					{t('screenreader.name')}
				</p>
				<div class="flex flex-wrap gap-1.5">
					<button
						type="button"
						class="klein"
						aria-pressed={simulator.vorhang}
						onclick={() => {
							simulator.vorhang = !simulator.vorhang;
							const Z = t('visualizer.zustaende');
							sagen(simulator.vorhang ? Z.gedrueckt : Z.nichtGedrueckt, { warten: true });
						}}
					>
						<span class="kasten" aria-hidden="true"></span>
						{t('screenreader.vorhang')}
					</button>
					<button type="button" class="klein" onclick={beenden}>
						{t('screenreader.beenden')}
					</button>
				</div>
			</div>
			<!-- Mitlesen: nur für die Augen (siehe oben) -->
			<ol class="verlauf" aria-hidden="true">
				{#each verlauf as v, i (v.n)}
					<li class:jetzt={i === verlauf.length - 1}>{v.text}</li>
				{/each}
			</ol>
			{#if !stimme}
				<p class="mt-1 text-sm text-text-leise">{t('screenreader.keineStimme')}</p>
			{/if}
			<ul class="hilfe" aria-label={t('screenreader.tastenTitel')}>
				{#each t('screenreader.tasten') as [taste, text] (taste)}
					<li><kbd>{taste}</kbd> {text}</li>
				{/each}
			</ul>
		</section>
	</div>
{/if}

<style>
	.vorhang {
		position: fixed;
		inset: 0;
		z-index: 90;
		display: grid;
		place-items: center;
		padding: 2rem 1.5rem 14rem;
		background-color: #000000;
		background-image: radial-gradient(circle, rgb(255 255 255 / 0.07) 1.5px, transparent 2px);
		background-size: 16px 16px;
		color: #b9b9d6; /* 10:1 auf Schwarz */
	}
	@media (prefers-reduced-motion: no-preference) {
		.vorhang {
			animation: zu 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes zu {
		from {
			opacity: 0;
		}
	}
	.vorhang-text {
		display: grid;
		justify-items: center;
		gap: 1.2rem;
		max-width: 34ch;
		text-align: center;
		font-size: clamp(1.05rem, 2vw, 1.3rem);
	}
	.auge {
		width: 4rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
	}

	.tafel {
		position: fixed;
		left: 50%;
		bottom: 1rem;
		z-index: 91;
		width: min(46rem, calc(100vw - 1.5rem));
		max-height: min(24rem, 60vh);
		overflow-y: auto;
		padding: 0.9rem 1.1rem 1rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand);
		box-shadow:
			0 0 0 1px rgb(242 193 78 / 0.25),
			0 30px 70px -20px rgb(0 0 0 / 0.8);
		transform: translateX(-50%);
	}
	.kopfzeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}
	.titel {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		font-weight: 800;
	}
	.punkt {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: #ff5a5a;
		box-shadow: 0 0 0 4px rgb(255 90 90 / 0.25);
	}
	.klein {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.75rem;
		padding: 0 0.95rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-text-leise);
		font-weight: 800;
		font-size: 0.95rem;
	}
	.klein:hover {
		background: var(--color-akzent-zart);
	}
	/* Gedrückt: gefülltes Kästchen UND gelber Rand (nicht nur Farbe) */
	.kasten {
		width: 0.95rem;
		height: 0.95rem;
		border-radius: 0.2rem;
		border: 2px solid currentColor;
	}
	.klein[aria-pressed='true'] {
		border-color: var(--color-akzent);
	}
	.klein[aria-pressed='true'] .kasten {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
	}
	/* Feste Höhe: Die Tafel wächst nicht bei jedem Satz. Sonst springen die Tasten weg, während man klickt. */
	.verlauf {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 0.2rem;
		height: 7rem;
		margin-top: 0.7rem;
		overflow: hidden;
		mask-image: linear-gradient(to bottom, transparent 0, #000 2.2rem);
	}
	.verlauf li {
		flex-shrink: 0;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		overflow: hidden;
	}
	.verlauf li {
		color: var(--color-text-leise);
		font-size: 0.95rem;
		overflow-wrap: anywhere;
	}
	.verlauf li.jetzt {
		color: var(--color-akzent);
		font-family: var(--font-plakat);
		font-weight: 800;
		font-size: clamp(1.1rem, 2.2vw, 1.4rem);
		line-height: 1.25;
	}
	.hilfe {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 1rem;
		margin-top: 0.8rem;
		padding-top: 0.7rem;
		border-top: 1px solid var(--color-rand);
		font-size: 0.9rem;
		color: var(--color-text-leise);
	}
	kbd {
		display: inline-block;
		min-width: 1.7rem;
		padding: 0 0.4rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-text-leise);
		color: var(--color-text);
		font-family: inherit;
		font-weight: 800;
		text-align: center;
	}
	/* Der Lesecursor (Pfeiltasten) ist sichtbar, wenn der Vorhang aus ist */
	:global(.sr-cursor) {
		outline: 3px dashed var(--color-fokus, #f2c14e) !important;
		outline-offset: 5px;
		border-radius: var(--radius-s);
	}
	@media (forced-colors: active) {
		.vorhang {
			background: Canvas;
			color: CanvasText;
		}
		.tafel {
			border: 2px solid CanvasText;
		}
	}
</style>
