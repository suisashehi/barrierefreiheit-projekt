<!--
  Startbereich: "Das Web gehört allen."
  Die große Idee: Ein Fokus-Ring springt wie bei der Tab-Taste von Wort zu Wort ("Tab-Tour").
  Dazu: Jeder Buchstabe steigt beim Laden aus dem Dunkel auf. Mit der Maus heben sich die Buchstaben
  in deiner Nähe ein Stück an, ein goldener Lichtkegel folgt dem Zeiger (bewegung.js).
  Im Hintergrund leuchtet Blindenschrift unter dem Zeiger. Alle Bewegung nur mit transform und opacity.
  Barrierefreiheit:
  - Die Überschrift ist echter Text (h1). Der Ring ist nur Deko (aria-hidden).
  - Die Tour dauert unter 5 Sekunden und stoppt dann von selbst (WCAG 2.2.2).
  - Sobald jemand selbst eine Taste drückt, hört die Tour sofort auf. Der echte Fokus hat Vorrang.
  - Bei "reduzierte Bewegung" oder "Animationen aus" gibt es keine Tour, keinen Ring und keine Maus-Effekte.
  - Die Überschrift steht für Screenreader als ganzer Satz da (sr-only). Die einzelnen Buchstaben
    sind aria-hidden. Sonst lesen manche Screenreader (VoiceOver am iPhone) Buchstabe für Buchstabe.
-->
<script>
	import { onMount } from 'svelte';
	import { t, sprache } from '#lib/i18n';
	import { zuBraille } from '#lib/i18n/braille.js';
	import Logo from '#lib/zugang/Logo.svelte';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { magnet, neuAufbau } from '#lib/zugang/bewegung.js';
	import Infotipp from './Infotipp.svelte';
	import BrailleFeld from '#lib/zugang/BrailleFeld.svelte';

	// "Anfrage"-Taste öffnet den Dialog (der liegt in +page.svelte)
	let { onanfragen } = $props();

	// Die Seite wird bei jedem Sprachwechsel neu aufgebaut ({#key} in +page.svelte). Darum reicht const.
	const zeilen = t('held.zeilen');
	// Nach einem Sprachwechsel steigen die Buchstaben nicht noch einmal auf (die Seite wird nur neu gebaut)
	const wieder = neuAufbau();
	const ANZAHL = zeilen.flat().length;
	const satz = t('held.braille');

	let buehne;
	// Laufende Nummer für jeden Buchstaben: für den gestaffelten Auftritt
	const nummern = zeilen.map((zeile, z) =>
		zeile.map((wort, w) => {
			const davor = zeilen.slice(0, z).flat().join('').length + zeile.slice(0, w).join('').length;
			return [...wort].map((_, b) => davor + b);
		})
	);
	let ring = $state({ x: 0, y: 0, b: 0, h: 0 });
	let ringSichtbar = $state(false);
	let schritt = $state(-1);
	let gedrueckt = $state(false);
	let fertig = $state(false);
	let uhren = [];

	function warte(ms, f) {
		uhren.push(setTimeout(f, ms));
	}

	/** Misst ein Wort und legt den Ring darum. */
	function messen(i) {
		const wort = buehne?.querySelectorAll('.wort')[i];
		if (!wort) return;
		const a = buehne.getBoundingClientRect();
		const r = wort.getBoundingClientRect();
		const luft = Math.max(10, r.height * 0.09);
		ring = {
			x: r.left - a.left - luft,
			y: r.top - a.top - luft * 0.5,
			b: r.width + luft * 2,
			h: r.height + luft
		};
	}

	function stopp() {
		uhren.forEach(clearTimeout);
		uhren = [];
		ringSichtbar = false;
		gedrueckt = false;
	}

	function tour() {
		stopp();
		fertig = false;
		if (!einstellungen.bewegungErlaubt) {
			fertig = true;
			return;
		}
		for (let i = 0; i < ANZAHL; i++) {
			warte(1700 + i * 720, () => {
				schritt = i;
				messen(i);
				ringSichtbar = true;
				gedrueckt = true;
				warte(170, () => (gedrueckt = false));
			});
		}
		warte(1700 + ANZAHL * 720 + 900, () => {
			ringSichtbar = false;
			fertig = true;
		});
	}

	/*
	  Buchstaben in der Nähe der Maus heben sich an und werden ein wenig größer (nur transform).
	  Jeder Buchstabe nähert sich seinem Ziel weich an (Lerp). Die Schleife stoppt, wenn alles ruht.
	*/
	function buchstabenWirkung(abschnitt) {
		if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
		const buchstaben = [...abschnitt.querySelectorAll('.titel .b')];
		const wert = buchstaben.map(() => 0);
		let maus = null;
		let schleife = 0;
		const R = 280;

		function lauf() {
			const mitten = buchstaben.map((b) => {
				const r = b.getBoundingClientRect();
				return [r.left + r.width / 2, r.top + r.height / 2];
			});
			let weiter = false;
			buchstaben.forEach((b, i) => {
				let ziel = 0;
				if (maus && einstellungen.bewegungErlaubt) {
					const d = Math.hypot(mitten[i][0] - maus.x, mitten[i][1] - maus.y);
					ziel = Math.max(0, 1 - d / R) ** 2;
				}
				wert[i] += (ziel - wert[i]) * 0.16;
				if (Math.abs(ziel - wert[i]) > 0.003) weiter = true;
				else wert[i] = ziel;
				b.style.transform = wert[i]
					? `translateY(${(-0.07 * wert[i]).toFixed(4)}em) scale(${(1 + 0.05 * wert[i]).toFixed(4)})`
					: '';
			});
			schleife = weiter ? requestAnimationFrame(lauf) : 0;
		}
		const starten = () => {
			if (!schleife) schleife = requestAnimationFrame(lauf);
		};
		const zeiger = (e) => {
			maus = { x: e.clientX, y: e.clientY };
			starten();
		};
		const weg = () => {
			maus = null;
			starten();
		};
		abschnitt.addEventListener('pointermove', zeiger, { passive: true });
		abschnitt.addEventListener('pointerleave', weg);
		return () => {
			cancelAnimationFrame(schleife);
			abschnitt.removeEventListener('pointermove', zeiger);
			abschnitt.removeEventListener('pointerleave', weg);
		};
	}

	onMount(() => {
		tour();
		// Echter Tastatur-Fokus beendet die Vorführung sofort.
		const echt = () => {
			if (!fertig) {
				stopp();
				fertig = true;
			}
		};
		const neuMessen = () => ringSichtbar && messen(schritt);
		window.addEventListener('keydown', echt);
		window.addEventListener('resize', neuMessen);
		return () => {
			stopp();
			window.removeEventListener('keydown', echt);
			window.removeEventListener('resize', neuMessen);
		};
	});
</script>

<section
	class="held feld-tusche relative isolate overflow-hidden"
	aria-labelledby="seitentitel"
	{@attach buchstabenWirkung}
>
	<BrailleFeld {satz} sprache={sprache()} />

	<!--
	  Die Licht-Zelle: das Punkto-Zeichen groß, als sechs Lichtpunkte (Braille "p": Punkte 1, 2, 3, 4).
	  Beim Laden gehen die Punkte nacheinander an, zweimal atmet das Licht, dann ist Ruhe (WCAG 2.2.2).
	  Beim Scrollen gleitet die Zelle langsamer als die Seite (Tiefe). Nur Deko.
	-->
	<div class="lichtzelle deko" class:bewegt={einstellungen.bewegungErlaubt} aria-hidden="true">
		{#each [[0, 0, true], [0, 1, true], [0, 2, true], [1, 0, true], [1, 1, false], [1, 2, false]] as [spalte, zeile, an], i (i)}
			<span class="lp" class:an style:--sp={spalte} style:--zl={zeile} style:--i={i}></span>
		{/each}
	</div>

	<div
		class="mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-[96rem] flex-col justify-center gap-8 px-5 pt-10 pb-14 sm:px-8 lg:pt-6"
	>
		<p class="flex items-center gap-3 text-lg font-bold">
			<Logo groesse="2.4rem" belebt={einstellungen.bewegungErlaubt} />
			{t('held.kicker')}
		</p>

		<div bind:this={buehne} class="relative">
			<h1
				id="seitentitel"
				class="titel plakat"
				class:bewegt={einstellungen.bewegungErlaubt}
				class:wieder
			>
				<span class="sr-only">{zeilen.flat().join(' ')}</span>
				<span aria-hidden="true">
					{#each zeilen as zeile, z (z)}
						<span class="zeile">
							{#each zeile as wort, w (w)}<span class="wort">
									{#each [...wort] as zeichen, b (b)}<span
											class="b"
											class:lichtpunkt={zeichen === '.' &&
												z === zeilen.length - 1 &&
												b === wort.length - 1}
											style:--n={nummern[z][w][b]}
										>
											{zeichen}
										</span>{#if b < wort.length - 1}<wbr />{/if}{/each}
								</span>{w < zeile.length - 1 ? ' ' : ''}{/each}
						</span>
					{/each}
				</span>
			</h1>

			<!--
			  Der springende Fokus-Ring. Nur Deko. Er besteht aus vier Kanten und einem Lichtschein.
			  Jede Kante wird nur mit transform verschoben und gestreckt: Das läuft auf der Grafikkarte.
			-->
			<div class="tabring" class:sichtbar={ringSichtbar} aria-hidden="true">
				<span
					class="schein"
					style:transform="translate({ring.x}px, {ring.y}px) scale({ring.b / 100}, {ring.h / 100})"
				></span>
				<span
					class="kante waag"
					style:transform="translate({ring.x}px, {ring.y}px) scaleX({ring.b})"
				></span>
				<span
					class="kante waag"
					style:transform="translate({ring.x}px, {ring.y + ring.h - 6}px) scaleX({ring.b})"
				></span>
				<span
					class="kante senk"
					style:transform="translate({ring.x}px, {ring.y}px) scaleY({ring.h})"
				></span>
				<span
					class="kante senk"
					style:transform="translate({ring.x + ring.b - 6}px, {ring.y}px) scaleY({ring.h})"
				></span>
			</div>
		</div>

		<div class="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
			<div>
				<p class="max-w-[44ch] text-xl leading-relaxed sm:text-2xl">
					{t('held.textVor')}
					{t('held.screenreader')}
					<Infotipp begriff={t('held.screenreader')}>{t('held.screenreaderInfo')}</Infotipp>{t(
						'held.textNach'
					)}
				</p>
				<div class="mt-9 flex flex-wrap gap-3">
					<a href="#reparatur" class="taste voll" {@attach magnet}>{t('held.cta1')}</a>
					<button type="button" class="taste" onclick={onanfragen}>{t('held.cta2')}</button>
				</div>
			</div>

			<!-- Die Tab-Taste: drückt sich bei jedem Sprung. Nur Deko, die Taste darunter ist echt. -->
			<div class="flex flex-col items-start gap-4 lg:items-end lg:text-right">
				<!-- Derselbe Satz in Brailleschrift. Für Screenreader aus, sonst liest er lauter Punktmuster. -->
				<div>
					<p class="braille" aria-hidden="true">{zuBraille(satz, sprache())}</p>
					<p class="mt-1 text-sm text-text-leise">{t('held.brailleHinweis')}</p>
				</div>
				<div class="flex items-center gap-4" aria-hidden="true">
					<span class="zaehler">{schritt >= 0 ? schritt + 1 : 0} / {ANZAHL}</span>
					<span class="tabtaste" class:gedrueckt>
						Tab
						<svg viewBox="0 0 24 24" class="size-6">
							<path
								d="M4 12h13m0 0-5-5m5 5-5 5M20 6v12"
								fill="none"
								stroke="currentColor"
								stroke-width="2.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</span>
				</div>
				{#if einstellungen.bewegungErlaubt}
					<button type="button" class="nochmal" onclick={tour}>{t('held.nochmal')}</button>
				{/if}
				<p class="hinweis" class:da={fertig}>{t('held.hinweis')}</p>
			</div>
		</div>
	</div>
</section>

<style>
	.titel {
		font-size: clamp(3rem, 8.4vw, 9rem);
		/* Genug Platz für Punkte und Akzente über den Buchstaben (ö, ë, à) */
		line-height: 1;
	}

	/* ===== Die Licht-Zelle (nur auf großen Bildschirmen) ===== */
	.lichtzelle {
		--d: clamp(3.6rem, 5.2vw, 6.4rem);
		position: absolute;
		top: clamp(7rem, 16vh, 11rem);
		right: clamp(2rem, 7vw, 9rem);
		z-index: 0;
		display: none;
		width: calc(var(--d) * 2.6);
		height: calc(var(--d) * 4.2);
		pointer-events: none;
	}
	@media (min-width: 1024px) {
		.lichtzelle {
			display: block;
		}
	}
	.lp {
		position: absolute;
		left: calc(var(--sp) * var(--d) * 1.6);
		top: calc(var(--zl) * var(--d) * 1.6);
		width: var(--d);
		height: var(--d);
		border-radius: 50%;
	}
	.lp.an {
		background: radial-gradient(circle at 35% 30%, #fff4d2 0%, #f2c14e 42%, #9a6c0c 100%);
		box-shadow:
			0 0 50px rgb(242 193 78 / 0.4),
			0 0 130px rgb(242 193 78 / 0.18);
	}
	.lp:not(.an) {
		border: 2px solid rgb(242 193 78 / 0.5);
	}
	/* Der Schein um jeden Punkt: atmet zweimal, dann steht er (unter 5 Sekunden) */
	.lp.an::after {
		content: '';
		position: absolute;
		inset: -60%;
		border-radius: 50%;
		background: radial-gradient(closest-side, rgb(242 193 78 / 0.3), transparent);
		opacity: 0.6;
	}
	@media (prefers-reduced-motion: no-preference) {
		.bewegt .lp {
			animation: aufleuchten 0.9s var(--feder) calc(0.5s + var(--i) * 0.16s) both;
		}
		.bewegt .lp.an::after {
			animation: atmen 1.6s ease-in-out calc(1.6s + var(--i) * 0.16s) 2 both;
		}
	}
	@keyframes aufleuchten {
		from {
			opacity: 0;
			transform: scale(0.3);
		}
	}
	@keyframes atmen {
		50% {
			opacity: 1;
			transform: scale(1.12);
		}
	}
	/* Tiefe: Beim Scrollen gleitet die Zelle langsamer nach oben als der Text */
	@supports (animation-timeline: scroll()) {
		@media (prefers-reduced-motion: no-preference) {
			.lichtzelle.bewegt {
				animation: tiefe linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100vh;
			}
		}
	}
	@keyframes tiefe {
		to {
			transform: translateY(28vh);
		}
	}
	/*
	  Am Handy füllt der Satz die Breite. Bei 400 % Zoom oder sehr großer Schrift dürfen die Buchstaben
	  notfalls mitten im Wort umbrechen. So wird nie etwas abgeschnitten (WCAG 1.4.10).
	*/
	@media (max-width: 640px) {
		.titel {
			font-size: clamp(2.3rem, 12.5vw, 5rem);
		}
		.titel .zeile {
			white-space: normal;
		}
		/* <wbr> zwischen den Buchstaben erlaubt den Umbruch, aber nur hier am Handy */
		.titel .wort {
			display: inline;
		}
	}
	.zeile {
		display: block;
		white-space: nowrap;
	}
	.wort,
	.b {
		display: inline-block;
	}

	/*
	  Auftritt: Jeder Buchstabe steigt aus dem Dunkel auf, leicht gedreht, und kommt zur Ruhe.
	  Nur opacity und transform. Danach steht alles still.
	*/
	/* backwards statt both: Nach dem Auftritt gehört transform wieder der Maus-Wirkung. */
	@media (prefers-reduced-motion: no-preference) {
		.bewegt:not(.wieder) .b {
			animation: aufsteigen 1s cubic-bezier(0.2, 0.8, 0.15, 1) calc(var(--n) * 34ms) backwards;
		}
	}
	@keyframes aufsteigen {
		from {
			opacity: 0;
			transform: translateY(0.5em) rotate(5deg) scale(0.96);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	.b {
		transform-origin: 50% 80%;
		transition: color 0.3s;
	}

	/* Der Ring: vier Kanten (je 6 Pixel dick) und ein Lichtschein. Nur transform und opacity. */
	/* Nicht .ring nennen: Das ist eine Tailwind-Klasse mit eigenem Schatten */
	.tabring {
		position: absolute;
		inset: 0;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.35s;
	}
	.tabring.sichtbar {
		opacity: 1;
	}
	.kante,
	.schein {
		position: absolute;
		top: 0;
		left: 0;
		transform-origin: 0 0;
		transition: transform 0.55s cubic-bezier(0.3, 1.3, 0.5, 1);
	}
	.kante {
		background: var(--color-signal);
	}
	.kante.waag {
		width: 1px;
		height: 6px;
	}
	.kante.senk {
		width: 6px;
		height: 1px;
	}
	.schein {
		width: 100px;
		height: 100px;
		background: radial-gradient(closest-side, rgb(242 193 78 / 0.22), transparent);
	}

	.braille {
		font-size: clamp(1.4rem, 2.6vw, 2.2rem);
		letter-spacing: 0.08em;
		line-height: 1.2;
		color: var(--color-signal);
	}

	/* Die Tab-Taste: Papier auf einem goldenen Sockel. Beim Drücken sinkt sie ein (nur transform). */
	.tabtaste {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.9rem 1.4rem 1.1rem;
		border-radius: var(--radius-m);
		background: var(--color-papier);
		color: var(--color-tusche);
		font-family: var(--font-sans);
		font-weight: 800;
		font-size: 1.5rem;
		transition: transform 0.12s;
	}
	.tabtaste::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--color-signal);
		transform: translateY(7px);
		transition: transform 0.12s;
	}
	.tabtaste.gedrueckt {
		transform: translateY(6px);
	}
	.tabtaste.gedrueckt::before {
		transform: translateY(1px);
	}
	.zaehler {
		font-family: var(--font-mono);
		font-weight: 700;
		font-variant-numeric: lining-nums tabular-nums;
		font-size: 1.4rem;
	}
	.nochmal {
		min-height: 2.75rem;
		padding: 0.3rem 0.2rem;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 5px;
	}
	.hinweis {
		font-size: 1.15rem;
		font-weight: 800;
		color: var(--color-signal);
		opacity: 0;
		transition: opacity 0.5s;
	}
	.hinweis.da {
		opacity: 1;
	}
	/* Nur auf Geräten mit Maus und Tastatur. Am Handy gibt es keine Tab-Taste. */
	@media not (hover: hover) {
		.hinweis {
			display: none;
		}
	}
</style>
