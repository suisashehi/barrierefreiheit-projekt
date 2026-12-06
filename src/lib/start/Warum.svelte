<!--
  "Warum das wichtig ist": große Zahlen in einem Bento-Grid (Kacheln in verschiedenen Größen).
  Jede Kachel ist ein <article> mit eigener Überschrift. Jede Zahl hat ihre Quelle.
  Das Diagramm gibt es zusätzlich als echte Tabelle (für Screenreader und zum Nachlesen).
  Ohne JavaScript oder ohne Bewegung sind Balken und Figuren sofort fertig.
  Das Diagramm kann man auch hören (Sonifikation): ein Ton pro Balken, hoher Ton = großer Wert.
  "Balken einzeln hören" ist ein echter Schieberegler: Pfeiltasten, Touch und Screenreader gehen von selbst.
-->
<script>
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import Zahl from './Zahl.svelte';

	import { t, zahl, datum } from '#lib/i18n';
	import Titel from './Titel.svelte';

	// Werte aus WebAIM Million 2026. Die Namen kommen aus dem Wörterbuch.
	const WERTE = [83.9, 53.1, 51.0, 46.3, 30.6, 13.5];
	const fehler = $derived(WERTE.map((wert, i) => ({ name: t('warum.fehler.namen')[i], wert })));
	const prozent = (z) => `${zahl(z, 1)}${t('meta.prozent')}`;
	const gesetzDatum = $derived(datum('2025-06-28'));

	// ===== Diagramm hören (Web Audio API) =====
	let tonGeht = $state(false);
	let spielt = $state(false);
	let klingt = $state(-1);
	let balken = $state(1);
	let ctx = null;
	let toene = [];
	let uhren = [];
	$effect(() => {
		tonGeht = 'AudioContext' in window || 'webkitAudioContext' in window;
		return stoppen;
	});

	/** Ein weicher Ton: 13,5 % klingt tief (etwa 265 Hz), 83,9 % hoch (etwa 700 Hz) */
	function ton(wert, start, dauer = 0.34) {
		const osz = ctx.createOscillator();
		const laut = ctx.createGain();
		osz.type = 'triangle';
		osz.frequency.value = 220 * 2 ** ((wert / 100) * 2);
		laut.gain.setValueAtTime(0.0001, start);
		laut.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
		laut.gain.exponentialRampToValueAtTime(0.0001, start + dauer);
		osz.connect(laut).connect(ctx.destination);
		osz.start(start);
		osz.stop(start + dauer + 0.05);
		toene.push(osz);
	}

	async function bereit() {
		ctx ??= new (window.AudioContext || window.webkitAudioContext)();
		if (ctx.state === 'suspended') await ctx.resume();
	}

	function stoppen() {
		for (const o of toene) {
			try {
				o.stop();
			} catch {
				// schon zu Ende
			}
		}
		toene = [];
		uhren.forEach(clearTimeout);
		uhren = [];
		spielt = false;
		klingt = -1;
	}

	async function abspielen() {
		if (spielt) {
			stoppen();
			return;
		}
		await bereit();
		stoppen();
		spielt = true;
		const SCHRITT = 0.45;
		const los = ctx.currentTime + 0.05;
		fehler.forEach((f, i) => {
			ton(f.wert, los + i * SCHRITT);
			uhren.push(setTimeout(() => (klingt = i), 50 + i * SCHRITT * 1000));
		});
		uhren.push(
			setTimeout(
				() => {
					spielt = false;
					klingt = -1;
				},
				50 + fehler.length * SCHRITT * 1000
			)
		);
	}

	async function einzeln() {
		await bereit();
		stoppen();
		const i = balken - 1;
		klingt = i;
		ton(fehler[i].wert, ctx.currentTime + 0.01, 0.45);
		uhren.push(setTimeout(() => (klingt = -1), 700));
	}

	const balkenText = $derived(
		t('warum.fehler.wert', {
			i: balken,
			m: fehler.length,
			name: fehler[balken - 1].name,
			wert: prozent(fehler[balken - 1].wert)
		})
	);

	// Balken und Figuren starten, sobald sie sichtbar sind. Ohne Bewegung sind sie sofort fertig.
	let sichtbar = $state(true);
	function beobachten(el) {
		if (!einstellungen.bewegungErlaubt) return;
		sichtbar = false;
		const b = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					sichtbar = true;
					b.disconnect();
				}
			},
			{ threshold: 0.25 }
		);
		b.observe(el);
		return () => b.disconnect();
	}
</script>

<section id="grundlagen" class="feld-gelb bogen" aria-labelledby="grundlagen-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="grundlagen-titel" class="abschnitt-titel max-w-[16ch]" {@attach enthuellen}>
			<Titel text={t('warum.titel')} />
		</h2>
		<p class="vorspann">{t('warum.vorspann')}</p>

		<div class="bento zahlen mt-14" class:sichtbar {@attach beobachten}>
			<!-- Große Kachel: Menschen -->
			<article class="kachel gross" aria-labelledby="k-wer">
				<h3 id="k-wer" class="kachel-titel">{t('warum.wer.titel')}</h3>
				<p class="riesig"><Zahl wert={16} hinten={t('meta.prozent')} /></p>
				<p class="max-w-[30ch] text-xl sm:text-2xl">{t('warum.wer.text')}</p>
				<!-- 6 Figuren, eine ist hervorgehoben: "1 von 6". Form und Farbe, nicht nur Farbe. -->
				<div class="figuren mt-8" aria-hidden="true">
					{#each { length: 6 }, i (i)}
						<svg viewBox="0 0 40 80" class:eine={i === 2} style:--i={i}>
							<circle cx="20" cy="12" r="10" />
							<path d="M6 78V40a14 14 0 0 1 28 0v38Z" />
						</svg>
					{/each}
				</div>
				<ul class="faelle mt-8">
					{#each t('warum.wer.faelle') as [art, beispiel] (art)}
						<li><strong>{art}</strong> {beispiel}</li>
					{/each}
				</ul>
				<p class="quelle">{t('warum.wer.quelle')}</p>
			</article>

			<!-- Kachel: das Web -->
			<article class="kachel web" aria-labelledby="k-web">
				<h3 id="k-web" class="kachel-titel">{t('warum.web.titel')}</h3>
				<p class="riesig"><Zahl wert={95.9} nachkomma={1} hinten={t('meta.prozent')} /></p>
				<p class="max-w-[32ch] text-lg sm:text-xl">{t('warum.web.text')}</p>
				<div class="balken mt-6" aria-hidden="true"><span style:--breite="95.9%"></span></div>
				<p class="quelle">{t('warum.web.quelle')}</p>
			</article>

			<!-- Kachel: das Gesetz (dunkel) -->
			<article class="kachel gesetz feld-tusche" aria-labelledby="k-gesetz">
				<h3 id="k-gesetz" class="kachel-titel">{t('warum.gesetz.titel')}</h3>
				<p class="plakat datum mt-4"><time datetime="2025-06-28">{gesetzDatum}</time></p>
				<p class="mt-4 max-w-[40ch] text-lg">{t('warum.gesetz.text')}</p>
			</article>

			<!-- Breite Kachel: die 6 häufigsten Fehler -->
			<article class="kachel breit" aria-labelledby="k-fehler">
				<h3 id="k-fehler" class="kachel-titel">{t('warum.fehler.titel')}</h3>
				<figure class="mt-6">
					<ul class="diagramm" aria-hidden="true">
						{#each fehler as f, i (i)}
							<li class:klingt={klingt === i}>
								<span class="d-name">{f.name}</span>
								<span class="d-balken"><span style:--breite="{f.wert}%" style:--i={i}></span></span>
								<span class="d-wert">{prozent(f.wert)}</span>
							</li>
						{/each}
					</ul>
					<figcaption class="mt-6 max-w-[60ch] text-lg text-text-leise">
						{t('warum.fehler.beschriftung')}
					</figcaption>
				</figure>
				{#if tonGeht}
					<div class="hoeren mt-6">
						<button
							type="button"
							class="taste voll"
							aria-describedby="hoeren-info"
							onclick={abspielen}
						>
							<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
								{#if spielt}
									<path d="M6 6h12v12H6z" fill="currentColor" />
								{:else}
									<path
										d="M3 10v4h3l4 3.5v-11L6 10H3Zm11.5-3.5a7 7 0 0 1 0 11M12.7 9a3.5 3.5 0 0 1 0 6"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
									/>
								{/if}
							</svg>
							{spielt ? t('warum.fehler.hoerenStopp') : t('warum.fehler.hoeren')}
						</button>
						<div class="erkunden">
							<label for="balken-regler" class="font-bold">{t('warum.fehler.erkunden')}</label>
							<input
								id="balken-regler"
								type="range"
								min="1"
								max={fehler.length}
								step="1"
								bind:value={balken}
								aria-valuetext={balkenText}
								oninput={einzeln}
							/>
							<output for="balken-regler" aria-hidden="true">{balkenText}</output>
						</div>
						<p id="hoeren-info" class="info">{t('warum.fehler.hoerenInfo')}</p>
					</div>
				{/if}
				<details class="mt-4">
					<summary
						class="inline-flex min-h-11 cursor-pointer items-center font-bold underline underline-offset-4"
					>
						{t('warum.fehler.tabelle')}
					</summary>
					<table class="mt-3 w-full max-w-2xl text-left">
						<caption class="sr-only">{t('warum.fehler.tabellenTitel')}</caption>
						<thead>
							<tr>
								<th scope="col" class="py-2">{t('warum.fehler.spalteFehler')}</th>
								<th scope="col" class="py-2 text-right">{t('warum.fehler.spalteSeiten')}</th>
							</tr>
						</thead>
						<tbody>
							{#each fehler as f, i (i)}
								<tr class="border-t border-rand">
									<th scope="row" class="py-2 font-normal">{f.name}</th>
									<td class="py-2 text-right">{prozent(f.wert)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</details>
			</article>

			<!-- Breite Kachel: Zitat -->
			<article class="kachel breit zitat-kachel" aria-labelledby="k-zitat">
				<h3 id="k-zitat" class="kachel-titel">{t('warum.zitat.titel')}</h3>
				<figure class="mt-6">
					<!-- lang="en": Auf der deutschen und französischen Seite wechselt der Screenreader für das Zitat auf Englisch (WCAG 3.1.2). -->
					<blockquote lang="en" class="plakat zitat">
						<p>
							“The power of the Web is in its universality. Access by everyone regardless of
							disability is an essential aspect.”
						</p>
					</blockquote>
					{#if t('warum.zitat.uebersetzung')}
						<p class="mt-6 max-w-[60ch] text-xl">{t('warum.zitat.uebersetzung')}</p>
					{/if}
					<figcaption class="mt-4 text-lg font-extrabold">{t('warum.zitat.quelle')}</figcaption>
				</figure>
			</article>
		</div>
	</div>
</section>

<style>
	/* Bento-Grid: 12 Spalten am großen Bildschirm, 6 am Tablet, 1 am Handy */
	.bento {
		display: grid;
		gap: clamp(0.9rem, 1.6vw, 1.4rem);
		grid-template-columns: minmax(0, 1fr);
	}
	@media (min-width: 720px) {
		.bento {
			grid-template-columns: repeat(6, minmax(0, 1fr));
		}
		.kachel {
			grid-column: span 6;
		}
		.web,
		.gesetz {
			grid-column: span 3;
		}
	}
	@media (min-width: 1100px) {
		.bento {
			grid-template-columns: repeat(12, minmax(0, 1fr));
		}
		.gross {
			grid-column: 1 / 8;
			grid-row: span 2;
		}
		.web,
		.gesetz {
			grid-column: 8 / 13;
		}
		.breit {
			grid-column: 1 / 13;
		}
	}
	.kachel {
		container-type: inline-size;
		padding: clamp(1.4rem, 3vw, 2.6rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
		box-shadow: var(--schatten-1);
	}
	.gesetz {
		background: var(--color-grund);
	}
	.kachel-titel {
		font-size: 1.15rem;
		font-weight: 800;
		color: var(--color-text-leise);
	}
	.riesig {
		margin-top: 0.4rem;
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(3.2rem, 21cqi, 11rem);
		line-height: 0.9;
		letter-spacing: -0.03em;
		font-variant-numeric: tabular-nums;
	}
	.web .riesig {
		font-size: clamp(3rem, 17cqi, 8rem);
	}
	.datum {
		font-size: clamp(2.2rem, 13cqi, 4.6rem);
	}
	.quelle {
		margin-top: 1.4rem;
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--color-text-leise);
	}

	.figuren {
		display: flex;
		gap: clamp(0.4rem, 1.5vw, 1.1rem);
		max-width: 26rem;
	}
	.figuren svg {
		flex: 1;
		fill: none;
		stroke: var(--color-text);
		stroke-width: 4;
	}
	.figuren .eine {
		fill: var(--color-akzent);
		stroke: var(--color-akzent);
	}
	@media (prefers-reduced-motion: no-preference) {
		.figuren svg {
			transition:
				transform 0.7s cubic-bezier(0.3, 1.4, 0.5, 1) calc(var(--i) * 80ms),
				opacity 0.5s calc(var(--i) * 80ms);
		}
		.zahlen:not(.sichtbar) .figuren svg {
			opacity: 0;
			transform: translateY(30%);
		}
	}
	.faelle {
		display: grid;
		gap: 0.5rem;
		font-size: 1.1rem;
	}
	.faelle li {
		padding: 0.75rem 1rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand);
	}

	/* Balken wachsen über transform (GPU) */
	.balken,
	.d-balken {
		display: block;
		height: 0.9rem;
		border-radius: var(--radius-pille);
		background: var(--color-akzent-zart);
		overflow: hidden;
	}
	.balken span,
	.d-balken span {
		display: block;
		height: 100%;
		width: var(--breite);
		border-radius: var(--radius-pille);
		background: var(--color-text);
		transform-origin: left;
	}
	@media (prefers-reduced-motion: no-preference) {
		.balken span,
		.d-balken span {
			transition: transform 1.3s cubic-bezier(0.2, 0.75, 0.15, 1) calc(var(--i, 0) * 90ms + 200ms);
		}
		.zahlen:not(.sichtbar) .balken span,
		.zahlen:not(.sichtbar) .d-balken span {
			transform: scaleX(0);
		}
	}

	.diagramm {
		display: grid;
		gap: 1rem;
	}
	.diagramm li {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr) 5.5rem;
		align-items: center;
		gap: 1.2rem;
		font-size: 1.1rem;
		font-weight: 700;
	}
	.d-balken {
		height: 1.6rem;
	}
	.d-wert {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: 1.35rem;
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 640px) {
		.diagramm li {
			grid-template-columns: minmax(0, 1fr) auto;
		}
		.d-balken {
			grid-column: 1 / -1;
			grid-row: 2;
			height: 1.1rem;
		}
	}

	/* Der Balken, der gerade klingt: Akzentfarbe UND ein Rahmen um die ganze Zeile (nicht nur Farbe) */
	.diagramm li {
		border-radius: var(--radius-s);
		outline: 3px solid transparent;
		outline-offset: 6px;
		transition: outline-color 0.15s;
	}
	.diagramm li.klingt {
		outline-color: var(--color-akzent);
	}
	.diagramm li.klingt .d-balken span {
		background: var(--color-akzent);
	}
	.hoeren {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: 1rem 1.5rem;
		padding: 1.2rem;
		border-radius: var(--radius-m);
		border: 2px dashed var(--color-rand-stark, var(--color-text-leise));
	}
	.erkunden {
		display: grid;
		gap: 0.2rem;
	}
	.erkunden input {
		width: 100%;
		height: 2.75rem;
		accent-color: var(--color-akzent);
		cursor: pointer;
	}
	.erkunden output {
		font-weight: 700;
		color: var(--color-text-leise);
	}
	.info {
		grid-column: 1 / -1;
		max-width: 62ch;
		color: var(--color-text-leise);
	}
	@media (max-width: 640px) {
		.hoeren {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.zitat {
		font-size: clamp(1.9rem, 4.2vw, 4rem);
		line-height: 1.04;
		max-width: 24ch;
	}
	@media print {
		.balken span,
		.d-balken span {
			transform: none !important;
		}
	}
</style>
