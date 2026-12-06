<!--
  "Selbst erleben": der Parcours. Sechs kleine Aufgaben, wie sie jeden Tag im Web vorkommen:
  blasser Code, Textwand, verstecktes Menü, Rätsel-Formular, Zoom 400 % und Zeitlimit.
  Erst mit Barrieren, wie viele Seiten sie noch haben. Dann mit einem Klick Licht an: Barrierefreiheit.
  Wir messen Zeit und Fehlversuche und zeigen den Unterschied. Am Ende steht das Ergebnis für alles.
  Würde: Wir spielen keine Behinderung nach. Wir zeigen Barrieren, die Websites bauen, und die man abbauen kann.
  Barrierefreiheit vom Parcours selbst:
  - Tabs nach W3C-Muster. Start, Aufgeben und Licht-Schalter sind echte Tasten mit Namen.
  - Die Zeit ist ein role="timer" (still). Start, Ende und Aufgeben werden angesagt (aria-live).
  - Mit Barrieren geht manches mit der Tastatur absichtlich nicht. Dann hilft "Aufgeben". Das zählt auch.
  - Ohne Bewegung: kein Lichtstreifen, die Szene ist sofort da.
-->
<script>
	import { onDestroy, tick } from 'svelte';
	import { t, zahl } from '#lib/i18n';
	import { enthuellen, lichtschiene } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import Schalter from '#lib/zugang/Schalter.svelte';
	import KontrastSzene from '#lib/parcours/KontrastSzene.svelte';
	import LesenSzene from '#lib/parcours/LesenSzene.svelte';
	import NavigationSzene from '#lib/parcours/NavigationSzene.svelte';
	import FormularSzene from '#lib/parcours/FormularSzene.svelte';
	import ZoomSzene from '#lib/parcours/ZoomSzene.svelte';
	import ZeitSzene from '#lib/parcours/ZeitSzene.svelte';
	import Titel from './Titel.svelte';

	const SZENEN = {
		kontrast: KontrastSzene,
		lesen: LesenSzene,
		navigation: NavigationSzene,
		formular: FormularSzene,
		zoom: ZoomSzene,
		zeit: ZeitSzene
	};
	const IDS = Object.keys(SZENEN);
	const aufgaben = $derived(t('parcours.aufgaben'));

	let aktiv = $state('kontrast');
	let frei = $state(false);
	// Phase: bereit (Start-Taste), laeuft, fertig
	let phase = $state('bereit');
	let runde = $state(0);
	let start = 0;
	let jetzt = $state(0);
	let fehler = $state(0);
	let uhr = 0;
	let fenster = $state();
	let licht = $state(false);

	// Ergebnisse pro Aufgabe und Modus: { ms, fehler, aufgegeben }
	const ergebnisse = $state(
		Object.fromEntries(IDS.map((id) => [id, { barriere: null, frei: null }]))
	);

	const aufgabe = $derived(aufgaben.find((a) => a.id === aktiv));
	const Szene = $derived(SZENEN[aktiv]);
	const modus = $derived(frei ? 'frei' : 'barriere');
	const verlauf = $derived(phase === 'laeuft' ? jetzt - start : 0);

	/** 83 400 ms wird zu "1:23" */
	function dauer(ms) {
		const s = Math.round(ms / 1000);
		return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
	}
	/** Für Screenreader: "1 Minute 23 Sekunden" statt "1:23" */
	function dauerText(ms) {
		const s = Math.round(ms / 1000);
		const m = Math.floor(s / 60);
		if (!m) return t('parcours.dauerKurz', { s });
		return m === 1
			? t('parcours.dauerLang1', { s: s % 60 })
			: t('parcours.dauerLang', { m, s: s % 60 });
	}
	const fehlerText = (n) =>
		n === 0
			? t('parcours.keineFehler')
			: n === 1
				? t('parcours.fehler1')
				: t('parcours.fehler', { n });

	function uhrStopp() {
		clearInterval(uhr);
		uhr = 0;
	}
	onDestroy(uhrStopp);

	async function starten() {
		uhrStopp();
		fehler = 0;
		runde++;
		phase = 'laeuft';
		start = jetzt = performance.now();
		uhr = setInterval(() => (jetzt = performance.now()), 250);
		ansagen(t('parcours.ansageStart', { auftrag: aufgabe.auftrag }));
		await tick();
		// Mit Tastatur geht es im Fenster weiter: erstes Bedienelement oder das Fenster selbst
		const ziel = fenster?.querySelector(
			'input:not([disabled]), button:not([disabled]), a[href], [tabindex="0"]'
		);
		(ziel ?? fenster)?.focus();
	}

	function fertig() {
		const ms = performance.now() - start;
		uhrStopp();
		jetzt = performance.now();
		ergebnisse[aktiv][modus] = { ms, fehler, aufgegeben: false };
		phase = 'fertig';
		ansagen(t('parcours.ansageFertig', { zeit: dauerText(ms) }) + ' ' + fehlerText(fehler) + '.');
	}

	function aufgeben() {
		uhrStopp();
		ergebnisse[aktiv][modus] = { ms: performance.now() - start, fehler, aufgegeben: true };
		phase = 'fertig';
		ansagen(t('parcours.ansageAufgegeben'));
	}

	/** Licht an oder aus: Die Aufgabe beginnt dann neu (sonst wäre die Zeit nicht fair). */
	function lichtWechsel(an) {
		uhrStopp();
		phase = 'bereit';
		runde++;
		if (an && einstellungen.bewegungErlaubt) {
			licht = false;
			requestAnimationFrame(() => (licht = true));
		}
		ansagen(an ? t('parcours.ansageLichtAn') : t('parcours.ansageLichtAus'));
	}

	async function mitLicht() {
		frei = true;
		lichtWechsel(true);
		await tick();
		starten();
	}

	function waehlen(id) {
		if (id === aktiv) return;
		uhrStopp();
		aktiv = id;
		phase = 'bereit';
		frei = false;
		runde++;
	}

	async function tabTaste(e, index) {
		let neu = null;
		if (e.key === 'ArrowRight') neu = (index + 1) % IDS.length;
		if (e.key === 'ArrowLeft') neu = (index - 1 + IDS.length) % IDS.length;
		if (e.key === 'Home') neu = 0;
		if (e.key === 'End') neu = IDS.length - 1;
		if (neu === null) return;
		e.preventDefault();
		waehlen(IDS[neu]);
		await tick();
		document.getElementById(`pc-tab-${aktiv}`)?.focus();
	}

	// ===== Vergleich =====
	const jetztErgebnis = $derived(ergebnisse[aktiv]);
	const groesste = $derived(
		Math.max(1, jetztErgebnis.barriere?.ms ?? 0, jetztErgebnis.frei?.ms ?? 0)
	);
	const vergleich = $derived.by(() => {
		const { barriere: b, frei: f } = jetztErgebnis;
		if (!b || !f || f.aufgegeben) return '';
		if (b.aufgegeben) return t('parcours.vergleichAufgegeben', { zeit: dauerText(f.ms) });
		const x = b.ms / f.ms;
		if (x < 1.15) return t('parcours.vergleichGleich');
		return t('parcours.vergleich', { x: zahl(x, 1) });
	});

	function status(id) {
		const e = ergebnisse[id];
		return e.barriere && e.frei ? 2 : e.barriere || e.frei ? 1 : 0;
	}

	// ===== Gesamt-Ergebnis: sobald alle Aufgaben in beiden Modi gemacht sind =====
	const alleFertig = $derived(IDS.every((id) => status(id) === 2));
	const summe = (m) => IDS.reduce((s, id) => s + (ergebnisse[id][m]?.ms ?? 0), 0);
	const aufgegebenAnzahl = $derived(IDS.filter((id) => ergebnisse[id].barriere?.aufgegeben).length);
</script>

<section id="parcours" class="feld-papier bogen" aria-labelledby="parcours-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="parcours-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('parcours.titel')} />
		</h2>
		<p class="vorspann">{t('parcours.vorspann')}</p>

		<div
			role="tablist"
			aria-label={t('parcours.tablist')}
			class="reiter mt-12"
			{@attach lichtschiene}
		>
			{#each aufgaben as a, i (a.id)}
				<button
					type="button"
					role="tab"
					id="pc-tab-{a.id}"
					aria-selected={aktiv === a.id}
					aria-controls="pc-panel"
					tabindex={aktiv === a.id ? 0 : -1}
					onclick={() => waehlen(a.id)}
					onkeydown={(e) => tabTaste(e, i)}
				>
					<span class="nr" aria-hidden="true">{i + 1}</span>
					<span>{a.name}</span>
					<span class="sr-only">, {t(`parcours.status${status(a.id)}`)}</span>
					<span class="stand s{status(a.id)}" aria-hidden="true"></span>
				</button>
			{/each}
		</div>

		<div
			role="tabpanel"
			id="pc-panel"
			aria-labelledby="pc-tab-{aktiv}"
			class="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
		>
			<!-- Das Fenster: eine kleine Website mit der Aufgabe -->
			<div class="min-w-0">
				<h3 class="sr-only">{aufgabe.name}</h3>
				<div class="fenster" class:hell={frei}>
					<div class="chrom" aria-hidden="true">
						<span class="punkte"><i></i><i></i><i></i></span>
						<span class="adresse">{aufgabe.adresse}</span>
						<span class="zeit">
							{dauer(phase === 'fertig' ? (ergebnisse[aktiv][modus]?.ms ?? 0) : verlauf)}
						</span>
					</div>
					<!-- Stille Uhr für Screenreader (role="timer" ist von sich aus nicht live) -->
					<p class="sr-only" role="timer">
						{t('parcours.zeit')}: {dauerText(
							phase === 'fertig' ? (ergebnisse[aktiv][modus]?.ms ?? 0) : verlauf
						)}
					</p>
					<div
						class="flaeche"
						bind:this={fenster}
						tabindex="-1"
						aria-label={t('parcours.fenster', { aufgabe: aufgabe.name })}
						role="group"
					>
						{#if phase === 'laeuft' || phase === 'fertig'}
							{#key runde}
								<div class="szene-rahmen">
									<Szene {frei} onfehler={() => fehler++} onfertig={fertig} />
								</div>
							{/key}
						{/if}
						{#if phase === 'bereit'}
							<div class="auftrag">
								<p class="auftrag-text">{aufgabe.auftrag}</p>
								<button type="button" class="taste voll mt-6" onclick={starten}>
									<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
										<path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" />
									</svg>
									{frei ? t('parcours.startenLicht') : t('parcours.starten')}
								</button>
							</div>
						{/if}
						{#if licht}
							<span class="lichtstreifen" aria-hidden="true" onanimationend={() => (licht = false)}
							></span>
						{/if}
					</div>
				</div>
				{#if phase === 'laeuft'}
					<div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
						<button type="button" class="taste" onclick={aufgeben}>{t('parcours.aufgeben')}</button>
						<p class="text-text-leise">{fehlerText(fehler)}</p>
					</div>
				{/if}
				{#if phase === 'fertig'}
					{@const e = ergebnisse[aktiv][modus]}
					<div class="geschafft mt-4">
						<p class="text-2xl font-extrabold">
							{e.aufgegeben
								? t('parcours.aufgegebenText')
								: t('parcours.geschafft', { zeit: dauer(e.ms) })}
						</p>
						<p class="text-text-leise">{fehlerText(e.fehler)}</p>
						<div class="mt-4 flex flex-wrap gap-3">
							{#if !frei}
								<button type="button" class="taste voll" onclick={mitLicht}>
									<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
										<circle cx="12" cy="12" r="4.5" fill="currentColor" />
										<path
											d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M4.9 19.1 7 17m10-10 2.1-2.1"
											stroke="currentColor"
											stroke-width="2"
											stroke-linecap="round"
										/>
									</svg>
									{t('parcours.mitLicht')}
								</button>
							{/if}
							<button type="button" class="taste" onclick={starten}>{t('parcours.nochmal')}</button>
						</div>
					</div>
				{/if}
			</div>

			<!-- Seite: Licht-Schalter, Vergleich, Einsicht -->
			<div class="seite min-w-0">
				<div class="licht-schalter" class:an={frei}>
					<span class="sonne" aria-hidden="true"></span>
					<Schalter
						bind:an={frei}
						beschriftung={t('parcours.licht')}
						beschreibung={t('parcours.lichtInfo')}
						onumschalten={lichtWechsel}
					/>
				</div>

				<h3 class="mt-8 text-xl font-extrabold">{t('parcours.vergleichTitel')}</h3>
				<dl class="balken mt-3">
					{#each ['barriere', 'frei'] as m (m)}
						{@const e = jetztErgebnis[m]}
						<div class="zeile {m}">
							<dt>{m === 'frei' ? t('parcours.barrierefrei') : t('parcours.mitBarrieren')}</dt>
							<dd>
								<span class="spur" aria-hidden="true">
									<span
										class:gestreift={e?.aufgegeben}
										style:transform="scaleX({e ? (e.aufgegeben ? 1 : e.ms / groesste) : 0})"
									></span>
								</span>
								<span class="wert">
									{#if !e}
										{t('parcours.offen')}
									{:else if e.aufgegeben}
										{t('parcours.aufgegeben')}
									{:else}
										<span aria-hidden="true">{dauer(e.ms)}</span>
										<span class="sr-only">{dauerText(e.ms)}</span>,
										{fehlerText(e.fehler)}
									{/if}
								</span>
							</dd>
						</div>
					{/each}
				</dl>
				{#if vergleich}
					<p class="vergleich">{vergleich}</p>
				{/if}
				<p class="einsicht">{aufgabe.einsicht}</p>
			</div>
		</div>

		{#if alleFertig}
			<div class="ergebnis feld-tusche mt-12" role="region" aria-labelledby="pc-ergebnis">
				<h3 id="pc-ergebnis" class="plakat text-[clamp(2.2rem,5vw,4rem)]">
					{t('parcours.gesamtTitel')}
				</h3>
				<p class="mt-5 text-xl">
					{t('parcours.gesamt', { a: dauer(summe('barriere')), b: dauer(summe('frei')) })}
				</p>
				{#if aufgegebenAnzahl}
					<p class="mt-2 text-lg">
						{aufgegebenAnzahl === 1
							? t('parcours.gesamtAufgegeben1')
							: t('parcours.gesamtAufgegeben', { n: aufgegebenAnzahl })}
					</p>
				{/if}
				<p class="mt-5 max-w-[56ch] text-xl text-text-leise">{t('parcours.gesamtText')}</p>
			</div>
		{/if}
	</div>
</section>

<style>
	.reiter {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	[role='tab'] {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		min-height: 3.25rem;
		padding: 0.5rem 1.1rem 0.5rem 0.6rem;
		border: 2px solid var(--color-rand-stark);
		font-size: 1.1rem;
		font-weight: 800;
		transition:
			background-color 0.2s,
			border-color 0.2s;
	}
	[role='tab']:hover {
		border-color: var(--color-text);
	}
	[role='tab'][aria-selected='true'] {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
		color: var(--color-auf-akzent);
	}
	.nr {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 2px solid currentColor;
		font-size: 1.05rem;
		font-variant-numeric: lining-nums;
	}
	/* Stand: leer, halb, voll (Form UND Farbe) */
	.stand {
		width: 0.8rem;
		height: 0.8rem;
		border-radius: 50%;
		border: 2px solid currentColor;
	}
	.stand.s1 {
		background: linear-gradient(90deg, currentColor 50%, transparent 50%);
	}
	.stand.s2 {
		background: currentColor;
	}

	/* ===== Das Fenster ===== */
	.fenster {
		border: 2px solid #0c0a09;
		background: #ffffff;
		color: #0c0a09;
		box-shadow: 10px 10px 0 #0c0a09;
	}
	:global(html[data-schema='dunkel']) .fenster {
		box-shadow: 10px 10px 0 #f2c14e;
	}
	.chrom {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.5rem 0.8rem;
		border-bottom: 2px solid #0c0a09;
		background: #f1efec;
		font-size: 0.85rem;
	}
	.punkte {
		display: flex;
		gap: 0.3rem;
	}
	.punkte i {
		width: 0.65rem;
		height: 0.65rem;
		border-radius: 50%;
		border: 1.5px solid #57534e;
	}
	.adresse {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		color: #44403c;
	}
	.zeit {
		font-family: var(--font-mono);
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}
	.flaeche {
		position: relative;
		isolation: isolate;
		min-height: 22rem;
		padding: clamp(1rem, 3vw, 2rem);
		overflow: hidden;
		/* Mit Barrieren wirkt alles etwas trüb: leicht grauer Grund. Mit Licht: klares Weiß. */
		background: #f5f4f2;
		transition: background-color 0.5s;
	}
	.hell .flaeche {
		background: #ffffff;
	}
	.flaeche:focus-visible {
		outline-offset: -6px;
	}
	.auftrag {
		display: grid;
		align-content: center;
		justify-items: start;
		min-height: 18rem;
	}
	.auftrag-text {
		max-width: 26ch;
		font-family: var(--font-plakat);
		font-weight: 600;
		letter-spacing: -0.03em;
		font-size: clamp(1.8rem, 3.2vw, 2.6rem);
		line-height: 1.05;
	}
	.auftrag .taste {
		--color-akzent: #1c1917;
		--color-auf-akzent: #fafaf9;
		--color-text: #0c0a09;
		--color-grund: #ffffff;
	}
	@media (prefers-reduced-motion: no-preference) {
		.szene-rahmen {
			animation: szene-auf 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes szene-auf {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
	}
	/* Der Lichtstreifen: Beim Einschalten wandert einmal Licht durch das Fenster */
	.lichtstreifen {
		position: absolute;
		inset: 0;
		z-index: 4;
		background: linear-gradient(
			100deg,
			transparent 20%,
			rgb(242 193 78 / 0.5) 45%,
			rgb(255 246 214 / 0.8) 50%,
			rgb(242 193 78 / 0.5) 55%,
			transparent 80%
		);
		pointer-events: none;
		animation: streifen 0.9s cubic-bezier(0.5, 0, 0.2, 1) both;
	}
	@keyframes streifen {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(100%);
		}
	}
	.geschafft {
		padding: 1.2rem 1.3rem;
		border: 2px solid var(--color-text);
	}

	/* ===== Seite ===== */
	.licht-schalter {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.8rem 1rem;
		border: 2px solid var(--color-text);
		background: var(--color-grund);
		transition: background-color 0.4s;
	}
	.licht-schalter.an {
		background: #f6d88a;
	}
	:global(html[data-schema='dunkel']) .licht-schalter.an {
		background: #2a2315;
	}
	:global(html[data-kontrast='hoch']) .licht-schalter.an {
		background: #000000;
	}
	:global(html[data-kontrast='hoch']) .fenster {
		box-shadow: none;
	}
	.licht-schalter :global(.schalter) {
		flex: 1;
	}
	.sonne {
		flex-shrink: 0;
		width: 2.6rem;
		height: 2.6rem;
		border-radius: 50%;
		border: 2px solid var(--color-text);
		transition: transform 0.5s var(--feder);
	}
	.an .sonne {
		background: radial-gradient(circle at 35% 30%, #fff4d2, #f2c14e 50%, #b8860b);
		border-color: #b8860b;
		box-shadow: 0 0 28px rgb(242 193 78 / 0.8);
		transform: scale(1.1);
	}
	.balken {
		display: grid;
		gap: 0.9rem;
	}
	.zeile {
		display: grid;
		gap: 0.3rem;
	}
	.zeile dt {
		font-weight: 800;
	}
	.spur {
		display: block;
		height: 1.1rem;
		border: 2px solid var(--color-text);
		overflow: hidden;
	}
	.spur span {
		display: block;
		height: 100%;
		background: var(--color-text-leise);
		transform-origin: left;
		transition: transform 0.9s var(--sanft);
	}
	.frei .spur span {
		background: #e0a722;
	}
	.spur span.gestreift {
		background: repeating-linear-gradient(-45deg, var(--color-warnung) 0 6px, transparent 6px 12px);
	}
	.wert {
		display: block;
		margin-top: 0.2rem;
		font-family: var(--font-mono);
		font-size: 0.95rem;
	}
	.vergleich {
		margin-top: 1.2rem;
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(1.6rem, 2.6vw, 2.2rem);
		line-height: 1.1;
		color: var(--color-goldtext);
	}
	.einsicht {
		margin-top: 1.2rem;
		padding-top: 1rem;
		border-top: 1px solid var(--color-rand);
		font-size: 1.1rem;
		color: var(--color-text-leise);
	}
	.ergebnis {
		padding: clamp(1.6rem, 4vw, 3rem);
	}
	@media (prefers-reduced-motion: reduce) {
		.lichtstreifen {
			display: none;
		}
		.spur span,
		.sonne {
			transition: none;
		}
	}
</style>
