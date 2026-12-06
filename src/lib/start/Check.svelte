<!--
  Selbst-Check mit Score: 13 Punkte zum Abhaken, nach den 4 Prinzipien der WCAG geordnet.
  - Echte Checkboxen in einem fieldset pro Prinzip. "So testest du es" ist ein <details> (geht ohne JS).
  - Der Score (0 bis 100) zählt mit. Ansage für Screenreader kurz nach der letzten Änderung.
  - Die Häkchen bleiben auf diesem Gerät gespeichert (localStorage).
  Dazu der automatische Schnelltest (schnelltest.js): für diese Seite oder für eingefügten HTML-Code.
  Und am Ende die Erklärung zur Barrierefreiheit (Erklaerung.svelte): Offene Punkte werden zu bekannten Lücken.
-->
<script>
	import { onMount, tick } from 'svelte';
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import { t } from '#lib/i18n';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { enthuellen, gestaffelt } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';
	import { pruefen, codePruefen } from './schnelltest.js';
	import Titel from './Titel.svelte';
	import Erklaerung from './Erklaerung.svelte';

	const SPEICHER = 'punkto-check';
	const punkte = $derived(t('check.punkte'));
	// Die 4 Prinzipien: [id, Buchstabe, Name] aus dem Wörterbuch
	const gruppen = $derived(t('prinzipien.tabs'));

	let erledigt = $state([]);
	const score = $derived(Math.round((100 * erledigt.length) / punkte.length));
	const stufe = $derived(
		t('check.stufen')[score === 100 ? 3 : score >= 70 ? 2 : score >= 40 ? 1 : 0]
	);

	// Was noch nicht abgehakt ist: [Text, WCAG-Nummer], für die Erklärung zur Barrierefreiheit
	const offene = $derived(
		punkte.filter((_, i) => !erledigt.includes(i)).map(([, text, , wcag]) => [text, wcag])
	);

	const anzeige = new Tween(0, { duration: 600, easing: cubicOut });
	$effect(() => {
		anzeige.set(score, { duration: einstellungen.bewegungErlaubt ? 600 : 0 });
	});
	const UMFANG = 2 * Math.PI * 52;

	let geladen = false;
	onMount(() => {
		try {
			const alt = JSON.parse(localStorage.getItem(SPEICHER) || '[]');
			if (Array.isArray(alt)) erledigt = alt.filter((i) => i >= 0 && i < punkte.length);
		} catch {
			// kein Speicher: leer starten
		}
		geladen = true;
	});

	// Speichern und kurz nach der letzten Änderung ansagen
	$effect(() => {
		const liste = [...erledigt];
		const text = t('check.ansage', { n: score, stufe });
		if (!geladen) return;
		try {
			localStorage.setItem(SPEICHER, JSON.stringify(liste));
		} catch {
			// Speichern geht nicht, der Score gilt trotzdem
		}
		const uhr = setTimeout(() => ansagen(text), 600);
		return () => clearTimeout(uhr);
	});

	/* ---------- Automatischer Schnelltest ---------- */
	let ergebnis = $state(null); // { quelle: 'seite' | 'code', regeln: [{ id, fehler }] }
	let code = $state('');
	let codeFehler = $state(false);
	let ergebnisTitel = $state();
	const regelNamen = $derived(Object.fromEntries(t('check.regeln')));
	const bestanden = $derived(ergebnis ? ergebnis.regeln.filter((r) => !r.fehler).length : 0);

	async function zeigen(quelle, regeln) {
		ergebnis = { quelle, regeln };
		await tick();
		ergebnisTitel?.focus();
		const n = regeln.filter((r) => !r.fehler).length;
		ansagen(t('check.ansageAuto', { n, gesamt: regeln.length }));
	}
	function seitePruefen() {
		zeigen('seite', pruefen(document));
	}
	function eingabePruefen() {
		codeFehler = !code.trim();
		if (codeFehler) {
			document.getElementById('check-code')?.focus();
			return;
		}
		zeigen('code', codePruefen(code));
	}
</script>

<section id="check" class="feld-gelb bogen" aria-labelledby="check-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="check-titel" class="abschnitt-titel max-w-[16ch]" {@attach enthuellen}>
			<Titel text={t('check.titel')} />
		</h2>
		<p class="vorspann">{t('check.vorspann')}</p>

		<div class="mt-14 grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
			<!-- Der Score: klebt auf großen Bildschirmen beim Scrollen mit -->
			<div class="min-w-0">
				<div class="score feld-tusche">
					<div class="kreis" aria-hidden="true">
						<svg viewBox="0 0 120 120">
							<circle cx="60" cy="60" r="52" class="spur" />
							<circle
								cx="60"
								cy="60"
								r="52"
								class="wert"
								style:stroke-dasharray={UMFANG}
								style:stroke-dashoffset={UMFANG * (1 - anzeige.current / 100)}
							/>
						</svg>
						<span class="zahl">{Math.round(anzeige.current)}</span>
					</div>
					<p class="mt-4 text-center">
						<span class="block text-sm text-text-leise">{t('check.score')}</span>
						<strong class="block text-2xl">{score} {t('check.vonHundert')}</strong>
						<span class="mt-1 block text-lg font-bold text-akzent">{stufe}</span>
						<span class="mt-1 block text-text-leise">
							{t('check.erfuellt', { n: erledigt.length, gesamt: punkte.length })}
						</span>
					</p>
					<button
						type="button"
						class="taste mt-5 w-full"
						onclick={() => (erledigt = [])}
						disabled={!erledigt.length}
					>
						{t('check.leeren')}
					</button>
				</div>
			</div>

			<!-- Die Checkliste: ein fieldset pro Prinzip -->
			<div class="min-w-0">
				<h3 class="sr-only">{t('check.listeTitel')}</h3>
				<div class="grid gap-6 md:grid-cols-2" {@attach gestaffelt}>
					{#each gruppen as [gid, buchstabe, gname] (gid)}
						<fieldset class="gruppe">
							<legend>
								<span class="buchstabe" aria-hidden="true">{buchstabe}</span>
								{gname}
							</legend>
							<ul class="grid gap-2">
								{#each punkte as [gruppe, text, test, wcag], i (i)}
									{#if gruppe === gid}
										<li class="punkt">
											<label>
												<input type="checkbox" value={i} bind:group={erledigt} />
												<span>
													{text}
													<span class="block text-sm text-text-leise">WCAG {wcag}</span>
												</span>
											</label>
											<details>
												<summary>{t('check.wieTesten')}</summary>
												<p>{test}</p>
											</details>
										</li>
									{/if}
								{/each}
							</ul>
						</fieldset>
					{/each}
				</div>
			</div>
		</div>

		<!-- Automatischer Schnelltest -->
		<div class="auto feld-papier mt-8" aria-labelledby="auto-titel" role="group">
			<div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
				<div class="min-w-0">
					<h3 id="auto-titel" class="plakat text-[clamp(1.6rem,4vw,2.4rem)]">
						{t('check.autoTitel')}
					</h3>
					<p class="mt-3 max-w-[52ch] text-lg">{t('check.autoText')}</p>
					<button type="button" class="taste voll mt-6" onclick={seitePruefen}>
						{t('check.dieseSeite')}
					</button>

					<details class="code mt-6">
						<summary>{t('check.eigenerCode')}</summary>
						<div class="mt-4 grid gap-3">
							<label for="check-code" class="font-extrabold">{t('check.codeLabel')}</label>
							<textarea
								id="check-code"
								rows="8"
								spellcheck="false"
								autocomplete="off"
								bind:value={code}
								oninput={() => (codeFehler = false)}
								aria-invalid={codeFehler ? 'true' : undefined}
								aria-describedby="check-code-hinweis{codeFehler ? ' check-code-fehler' : ''}"
							></textarea>
							<p id="check-code-hinweis" class="text-sm text-text-leise">
								{t('check.codeHinweis')}
							</p>
							{#if codeFehler}
								<p id="check-code-fehler" class="fehler">
									<span aria-hidden="true">!</span>{t('check.codeLeer')}
								</p>
							{/if}
							<div class="flex flex-wrap gap-3">
								<button
									type="button"
									class="taste"
									onclick={() => (code = t('check.beispielCode'))}
								>
									{t('check.beispiel')}
								</button>
								<button type="button" class="taste voll" onclick={eingabePruefen}>
									{t('check.codePruefen')}
								</button>
							</div>
						</div>
					</details>
				</div>

				<div class="min-w-0">
					{#if ergebnis}
						<h4 bind:this={ergebnisTitel} tabindex="-1" class="text-xl font-extrabold">
							{ergebnis.quelle === 'seite' ? t('check.ergebnisSeite') : t('check.ergebnisCode')}
						</h4>
						<p class="mt-1 text-lg">
							{t('check.bestanden', { n: bestanden, gesamt: ergebnis.regeln.length })}
						</p>
						<ul class="regeln mt-4">
							{#each ergebnis.regeln as r (r.id)}
								<li class:ok={!r.fehler}>
									<span class="zeichen" aria-hidden="true">{r.fehler ? '✕' : '✓'}</span>
									<span class="min-w-0 flex-1 font-bold">{regelNamen[r.id]}</span>
									<span class="urteil">
										{r.fehler ? t('check.nichtOk') : t('check.ok')}{#if r.fehler}
											<span class="block text-sm font-normal">
												{r.fehler === 1 ? t('check.stelle') : t('check.stellen', { n: r.fehler })}
											</span>{/if}
									</span>
								</li>
							{/each}
						</ul>
					{/if}
					<p class="mt-5 text-text-leise">{t('check.grenze')}</p>
				</div>
			</div>
		</div>

		<!-- Aus dem Check wird die Erklärung zur Barrierefreiheit (Entwurf) -->
		<Erklaerung {offene} {score} />
	</div>
</section>

<style>
	.score {
		padding: 1.75rem;
		border-radius: var(--radius-l);
		box-shadow: var(--schatten-2);
	}
	@media (min-width: 1024px) and (min-height: 640px) {
		.score {
			position: sticky;
			top: 7.5rem;
		}
	}
	/* Nicht .ring nennen: So heißt in Tailwind eine Klasse mit Schatten-Rahmen */
	.kreis {
		position: relative;
		width: min(12rem, 70%);
		margin-inline: auto;
	}
	.kreis svg {
		display: block;
		width: 100%;
		transform: rotate(-90deg);
	}
	.spur,
	.wert {
		fill: none;
		stroke-width: 11;
	}
	.spur {
		stroke: var(--color-rand-stark);
		opacity: 0.35;
	}
	.wert {
		stroke: var(--color-akzent);
		stroke-linecap: round;
	}
	.zahl {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(2.6rem, 6vw, 3.6rem);
		font-variant-numeric: tabular-nums;
	}

	.gruppe {
		min-width: 0;
		padding: 1.25rem;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
	}
	legend {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		float: left;
		width: 100%;
		margin-bottom: 0.9rem;
		font-size: 1.2rem;
		font-weight: 800;
	}
	legend + ul {
		clear: both;
	}
	.buchstabe {
		display: grid;
		place-items: center;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: var(--radius-s);
		background: var(--color-text);
		color: var(--color-grund);
		font-family: var(--font-mono);
		font-weight: 700;
	}
	.punkt {
		padding: 0.6rem 0.7rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand);
		transition:
			background-color 0.25s,
			border-color 0.25s;
	}
	.punkt:has(:checked) {
		border-color: var(--color-erfolg);
		background: color-mix(in srgb, var(--color-erfolg) 9%, var(--color-flaeche));
		box-shadow: inset 0 0 0 1px var(--color-erfolg);
	}
	.punkt label {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		cursor: pointer;
		font-weight: 700;
	}
	.punkt input {
		flex-shrink: 0;
		width: 1.4rem;
		height: 1.4rem;
		margin-top: 0.15rem;
		accent-color: var(--color-erfolg);
	}
	details summary {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		cursor: pointer;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.punkt details {
		margin-left: 2.15rem;
	}
	.punkt details p {
		padding-bottom: 0.4rem;
		color: var(--color-text-leise);
	}

	.auto {
		padding: clamp(1.4rem, 4vw, 2.5rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-1);
	}
	.code summary {
		font-size: 1.1rem;
	}
	textarea {
		width: 100%;
		padding: 0.8rem 1rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-flaeche);
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: 0.95rem;
		line-height: 1.5;
		resize: vertical;
	}
	textarea[aria-invalid='true'] {
		border: 2px solid var(--color-warnung);
	}
	.fehler {
		display: flex;
		gap: 0.5rem;
		color: var(--color-warnung);
		font-weight: 700;
	}
	.fehler span {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 1.35rem;
		height: 1.35rem;
		border-radius: var(--radius-pille);
		background: var(--color-warnung);
		color: var(--color-grund);
		font-weight: 700;
	}
	h4:focus {
		outline: none;
	}
	h4:focus-visible {
		outline: 4px solid var(--color-fokus);
		outline-offset: 4px;
	}
	.regeln {
		display: grid;
		gap: 0.4rem;
	}
	.regeln li {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.55rem 0.8rem 0.55rem 0.55rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand);
	}
	.regeln .zeichen {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-warnung);
		color: var(--color-warnung);
		font-weight: 700;
	}
	.regeln li.ok .zeichen {
		border-color: var(--color-erfolg);
		background: var(--color-erfolg);
		color: var(--color-grund);
	}
	.urteil {
		flex-shrink: 0;
		text-align: right;
		font-weight: 800;
		color: var(--color-warnung);
	}
	.ok .urteil {
		color: var(--color-erfolg);
	}
	@media (forced-colors: active) {
		.wert {
			stroke: Highlight;
		}
	}
</style>
