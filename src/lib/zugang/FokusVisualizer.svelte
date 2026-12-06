<!--
  Screenreader- und Tab-Visualizer (Cockpit oder Taste S).
  - Bei jedem Fokus zeigt eine Tafel, was ein Screenreader ungefähr sagt: Name, Rolle, Zustand.
    Rolle und Name rechnet labor/zugang.js aus (vereinfachtes accname). Die Wörter kommen aus dem Wörterbuch.
  - Ein gelber Pfad mit Nummern zeichnet die letzten 15 Tab-Schritte auf die Seite.
  Barrierefreiheit:
  - Die Tafel ist ein normaler Bereich (role="region") mit echten Tasten. Sie ist KEIN Live-Bereich:
    Screenreader-Nutzer hören die Elemente ja schon selbst, doppelt wäre störend.
  - Der Pfad ist nur Bild (aria-hidden) und fängt keine Klicks (pointer-events: none).
  - Damit die Tafel nichts verdeckt, bekommt die Seite unten mehr scroll-padding (WCAG 2.4.11).
  - Ohne Bewegung erscheint der Pfad sofort, ohne Zeichen-Animation.
-->
<script>
	import { t } from '#lib/i18n';
	import { beschreiben as beschreibenAllgemein, verbinden } from './beschreiben.js';
	import { einstellungen } from './einstellungen.svelte.js';
	import { vorleser } from './vorleser.svelte.js';
	import { ansagen } from './ansage.svelte.js';

	const MAX = 15;
	let info = $state(null);
	let schritt = $state(0);
	let punkte = $state([]); // [{ x, y, n }] in Seiten-Koordinaten
	let versatz = $state({ x: 0, y: 0 }); // aktuelle Scroll-Position
	let tafel = $state();
	let pfad = [];

	/** Was ein Screenreader ungefähr sagt (lokalisiert). Ohne Rolle heißt es hier "Gruppe". */
	function beschreiben(el) {
		const info = beschreibenAllgemein(el);
		if (!info.rolle) {
			info.rolle = t('visualizer.rollen').group;
			info.sprechtext = verbinden([info.name, info.rolle, ...info.zustaende]);
		}
		return info;
	}

	function neuBerechnen() {
		pfad = pfad.filter((p) => p.el.isConnected);
		punkte = pfad.map(({ el, n }) => {
			const r = el.getBoundingClientRect();
			return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY, n };
		});
		versatz = { x: scrollX, y: scrollY };
	}

	function leeren() {
		pfad = [];
		punkte = [];
		schritt = 0;
		info = null;
	}

	$effect(() => {
		if (!einstellungen.visualizer) {
			leeren();
			return;
		}
		const fokus = (e) => {
			const el = e.target;
			if (!(el instanceof Element) || el === document.body) return;
			schritt++;
			pfad.push({ el, n: schritt });
			if (pfad.length > MAX) pfad.shift();
			info = beschreiben(el);
			neuBerechnen();
		};
		let rahmen = 0;
		const scrollen = () => {
			if (rahmen) return;
			// Neu messen: Die Abschnitte gleiten beim Scrollen ein Stück (Plakat-Bögen)
			rahmen = requestAnimationFrame(() => {
				rahmen = 0;
				neuBerechnen();
			});
		};
		document.addEventListener('focusin', fokus);
		window.addEventListener('scroll', scrollen, { passive: true });
		window.addEventListener('resize', neuBerechnen);
		// Was schon den Fokus hat, kommt gleich in die Tafel
		if (document.activeElement && document.activeElement !== document.body)
			info = beschreiben(document.activeElement);
		return () => {
			cancelAnimationFrame(rahmen);
			document.removeEventListener('focusin', fokus);
			window.removeEventListener('scroll', scrollen);
			window.removeEventListener('resize', neuBerechnen);
		};
	});

	// Mehr Platz unten beim Scrollen, damit die Tafel kein fokussiertes Element verdeckt
	$effect(() => {
		if (!einstellungen.visualizer || !tafel) return;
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

	/** Die Tafel und der Pfad hängen direkt im <body>, unabhängig von Kopf oder Labor-Leiste */
	function zumBody(el) {
		document.body.append(el);
		return () => el.remove();
	}

	const linie = $derived(punkte.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' '));
</script>

{#if einstellungen.visualizer}
	<div class="vis" {@attach zumBody}>
		<svg class="pfad" aria-hidden="true" focusable="false">
			<g transform="translate({-versatz.x} {-versatz.y})">
				{#if punkte.length > 1}
					<path d={linie} class="unten" />
					<!-- Bei jedem neuen Schritt laufen die Striche 3-mal in Tab-Richtung (unter 5 Sekunden) -->
					{#key schritt}
						<path d={linie} class="oben" class:zeichnen={einstellungen.bewegungErlaubt} />
					{/key}
				{/if}
				{#each punkte as p, i (p.n)}
					<g transform="translate({p.x} {p.y})" class:neu={i === punkte.length - 1}>
						<circle r="14" />
						<text dy="0.35em">{p.n}</text>
					</g>
				{/each}
			</g>
		</svg>

		<section
			bind:this={tafel}
			class="tafel feld-tusche"
			class:hoch={vorleser.laeuft}
			aria-label={t('visualizer.region')}
		>
			<div class="kopfzeile">
				<p class="text-sm font-bold text-text-leise">
					{info ? t('visualizer.schritt', { n: schritt }) : t('visualizer.region')}
				</p>
				<div class="flex gap-1.5">
					<button type="button" class="klein" onclick={leeren} disabled={!punkte.length}>
						{t('visualizer.leeren')}
					</button>
					<button
						type="button"
						class="klein"
						onclick={() => {
							einstellungen.visualizer = false;
							ansagen(t('cockpit.aus', { name: t('cockpit.visualizer')[0] }));
						}}
					>
						{t('visualizer.aus')}
					</button>
				</div>
			</div>
			{#if info}
				<p class="mt-2 text-sm">{t('visualizer.sagt')}</p>
				<p class="sprechtext">„{info.sprechtext || info.rolle}“</p>
				<dl class="werte">
					<div>
						<dt>{t('visualizer.rolle')}</dt>
						<dd>{info.rolle}</dd>
					</div>
					<div>
						<dt>{t('visualizer.name')}</dt>
						<dd class:fehlt={!info.name}>{info.name || t('visualizer.ohneName')}</dd>
					</div>
					<div>
						<dt>{t('visualizer.zustand')}</dt>
						<dd>{info.zustaende.join(', ') || t('visualizer.keinZustand')}</dd>
					</div>
				</dl>
			{:else}
				<p class="mt-2">{t('visualizer.start')}</p>
			{/if}
		</section>
	</div>
{/if}

<style>
	.pfad {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
		z-index: 55;
		pointer-events: none;
		overflow: visible;
		forced-color-adjust: none;
	}
	.unten,
	.oben {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	/* Zwei Linien: dunkel unten, gelb oben. So sieht man den Pfad auf hellen und dunklen Flächen. */
	.unten {
		stroke: #0c0a09;
		stroke-width: 7;
	}
	.oben {
		stroke: #f2c14e;
		stroke-width: 3.5;
		stroke-dasharray: 10 7;
	}
	@media (prefers-reduced-motion: no-preference) {
		.oben.zeichnen {
			animation: laufen 1.1s linear 3;
		}
		.neu circle {
			animation: ankommen 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
		}
	}
	/* Der neue Weg leuchtet dreimal auf (nur opacity). Bei "Animationen aus" steht alles (layout.css). */
	@keyframes laufen {
		50% {
			opacity: 0.35;
		}
	}
	/* Der neue Kreis springt federnd auf (nur transform) */
	@keyframes ankommen {
		from {
			transform: scale(0);
		}
	}
	circle {
		transform-box: fill-box;
		transform-origin: center;
		fill: #0c0a09;
		stroke: #f2c14e;
		stroke-width: 3;
	}
	.neu circle {
		fill: #f2c14e;
		stroke: #0c0a09;
	}
	text {
		fill: #ffffff;
		font-family: var(--font-sans);
		font-size: 13px;
		font-weight: 800;
		text-anchor: middle;
	}
	.neu text {
		fill: #0c0a09;
	}

	.tafel {
		position: fixed;
		left: 1rem;
		bottom: calc(var(--unten-frei, 0px) + 1rem);
		z-index: 56;
		width: min(25rem, calc(100vw - 2rem));
		max-height: 45vh;
		overflow: auto;
		padding: 1rem 1.15rem 1.15rem;
		border-radius: var(--radius-l);
		border: 2px solid var(--color-akzent);
		box-shadow: var(--schatten-2);
		font-family: var(--font-sans);
		line-height: 1.45;
	}
	/* Läuft das Vorlesen, rutscht die Tafel über die Vorlese-Leiste */
	.tafel.hoch {
		bottom: calc(var(--unten-frei, 0px) + 6.5rem);
	}
	.kopfzeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}
	.klein {
		min-height: 2.25rem;
		padding: 0 0.8rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-size: 0.85rem;
		font-weight: 700;
	}
	.klein:hover:not(:disabled) {
		background: var(--color-akzent-zart);
	}
	.klein:disabled {
		opacity: 0.55;
	}
	.klein:focus-visible {
		outline: 3px solid var(--color-fokus);
		outline-offset: 2px;
	}
	.sprechtext {
		margin-top: 0.2rem;
		color: var(--color-akzent);
		font-size: 1.25rem;
		font-weight: 800;
		overflow-wrap: anywhere;
	}
	.werte {
		display: grid;
		gap: 0.2rem;
		margin-top: 0.7rem;
		font-size: 0.9rem;
	}
	.werte div {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr);
		gap: 0.5rem;
	}
	.werte dt {
		color: var(--color-text-leise);
	}
	.werte dd {
		font-weight: 700;
		overflow-wrap: anywhere;
	}
	.werte dd.fehlt {
		color: var(--color-warnung);
	}
	@media (forced-colors: active) {
		.unten {
			stroke: Canvas;
		}
		.oben,
		circle {
			stroke: Highlight;
		}
		circle {
			fill: Canvas;
		}
		text {
			fill: CanvasText;
		}
	}
</style>
