<!--
  NACHHER: Der Sitzplan als ARIA-Grid, in 3D gekippt wie ein echter Saal.

  Die Idee ("roving tabindex"):
  - Der ganze Sitzplan ist nur EIN Tab-Stopp. Sonst müsste man 60 Mal Tab drücken.
  - Nur ein Sitz hat tabindex="0", alle anderen tabindex="-1".
  - Mit den Pfeiltasten wandert der Fokus von Sitz zu Sitz, wie in einer Tabelle.
  - Enter oder Leertaste wählt den Platz (das kann <button> von selbst).

  Belegt, frei und gewählt sieht man an Form und Muster, nicht nur an der Farbe.
-->
<script>
	import { sitzplan, PLAETZE_PRO_REIHE } from '#lib/daten/sitze.js';
	import { filmMitId } from '#lib/daten/filme.js';
	import { TICKET, MAX_PLAETZE, euro } from '#lib/daten/preise.js';

	let { vorstellung, plaetze = $bindable() } = $props();

	const film = $derived(filmMitId(vorstellung.filmId));
	const plan = $derived(sitzplan(`${vorstellung.filmId}-${vorstellung.zeit}`));

	let aktiv = $state('C5'); // Der Sitz, der gerade tabindex="0" hat
	let meldung = $state(''); // Text für den Live-Bereich
	let raster;

	function zusammenfassung(liste) {
		if (!liste.length) return 'Kein Platz gewählt.';
		return `${liste.length} ${liste.length === 1 ? 'Platz' : 'Plätze'}, ${euro(liste.length * TICKET)}.`;
	}

	function waehle(sitz) {
		if (sitz.belegt) {
			meldung = `Platz ${sitz.id} ist schon belegt.`;
			return;
		}
		if (plaetze.includes(sitz.id)) {
			plaetze = plaetze.filter((p) => p !== sitz.id);
			meldung = `Platz ${sitz.id} abgewählt. ${zusammenfassung(plaetze)}`;
			return;
		}
		if (plaetze.length >= MAX_PLAETZE) {
			meldung = `Du kannst höchstens ${MAX_PLAETZE} Plätze wählen.`;
			return;
		}
		plaetze = [...plaetze, sitz.id];
		meldung = `Platz ${sitz.id} gewählt. ${zusammenfassung(plaetze)}`;
	}

	/** Pfeiltasten, Pos1 und Ende bewegen den Fokus im Raster. */
	function taste(e) {
		const reihen = plan.map((r) => r.name);
		let r = reihen.indexOf(aktiv[0]);
		let n = Number(aktiv.slice(1));

		if (e.key === 'ArrowRight') n = Math.min(n + 1, PLAETZE_PRO_REIHE);
		else if (e.key === 'ArrowLeft') n = Math.max(n - 1, 1);
		else if (e.key === 'ArrowDown') r = Math.min(r + 1, reihen.length - 1);
		else if (e.key === 'ArrowUp') r = Math.max(r - 1, 0);
		else if (e.key === 'Home') n = 1;
		else if (e.key === 'End') n = PLAETZE_PRO_REIHE;
		else return;

		e.preventDefault(); // sonst scrollt die Seite mit den Pfeiltasten
		aktiv = `${reihen[r]}${n}`;
		raster.querySelector(`[data-sitz="${aktiv}"]`)?.focus();
	}

	function beschriftung(sitz) {
		let text = `Reihe ${sitz.reihe}, Platz ${sitz.nummer}`;
		if (sitz.rollstuhl) text += ', Rollstuhlplatz';
		if (sitz.belegt) text += ', belegt';
		return text;
	}
</script>

{#snippet sitzSymbol(art)}
	{#if art === 'gewaehlt'}
		<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>
	{:else if art === 'belegt'}
		<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9" /></svg>
	{:else if art === 'rollstuhl'}
		<svg viewBox="0 0 20 20" aria-hidden="true" class="rolli">
			<circle cx="9" cy="3.2" r="1.8" />
			<path d="M9 6v6h5l2 5M9 9h4" />
			<path d="M6.5 9.5a5 5 0 1 0 6.5 6" />
		</svg>
	{/if}
{/snippet}

<section
	id="sitzplatz"
	aria-labelledby="sitz-titel"
	class="relative isolate overflow-hidden bg-kino-1"
>
	<!-- Licht von der Leinwand. Als eigenes Element, damit der Kontrast-Check die Farben messen kann. -->
	<div class="licht" aria-hidden="true"></div>
	<div class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
		<h2 id="sitz-titel" class="font-display text-6xl font-extrabold wrap-anywhere sm:text-7xl">
			Sitzplatz wählen
		</h2>
		<p class="mt-2 text-xl">
			<strong>{film.titel}</strong>, heute um {vorstellung.zeit} Uhr, Saal 1
		</p>
		<p id="sitz-hilfe" class="mt-3 max-w-prose text-leise">
			Tastatur: Mit Tab kommst du in den Sitzplan. Mit den Pfeiltasten gehst du von Platz zu Platz.
			Enter oder Leertaste wählt den Platz.
		</p>

		<div class="mt-16 grid items-start gap-14 lg:grid-cols-[1fr_340px]">
			<div data-loesung="sitze" class="min-w-0">
				<!-- Die Leinwand ist nur Deko. Im Namen vom Raster steht schon, wo vorne ist. -->
				<div class="leinwand" aria-hidden="true"><span>Leinwand</span></div>

				<div class="perspektive">
					<div
						bind:this={raster}
						role="grid"
						aria-label="Sitzplan Saal 1, die Leinwand ist vorne bei Reihe A"
						aria-describedby="sitz-hilfe"
						class="raster"
					>
						{#each plan as reihe (reihe.name)}
							<div role="row" class="flex items-center gap-1 py-[3px] sm:gap-1.5">
								<span
									role="rowheader"
									class="w-6 text-center font-display text-2xl font-bold text-leise sm:w-8"
								>
									{reihe.name}
								</span>
								{#each reihe.sitze as sitz (sitz.id)}
									{@const gewaehlt = plaetze.includes(sitz.id)}
									<span role="gridcell" class:gang={sitz.nummer === 6}>
										<button
											type="button"
											class="sitz"
											class:belegt={sitz.belegt}
											class:gewaehlt
											class:rollstuhl={sitz.rollstuhl}
											data-sitz={sitz.id}
											tabindex={aktiv === sitz.id ? 0 : -1}
											aria-label={beschriftung(sitz)}
											aria-pressed={gewaehlt}
											aria-disabled={sitz.belegt ? 'true' : undefined}
											onclick={() => waehle(sitz)}
											onfocus={() => (aktiv = sitz.id)}
											onkeydown={taste}
										>
											{@render sitzSymbol(
												gewaehlt
													? 'gewaehlt'
													: sitz.belegt
														? 'belegt'
														: sitz.rollstuhl
															? 'rollstuhl'
															: ''
											)}
										</button>
									</span>
								{/each}
							</div>
						{/each}
					</div>
				</div>
			</div>

			<div class="rounded-3xl border border-white/10 bg-kino-1/90 p-7 backdrop-blur">
				<h3 class="font-display text-3xl font-bold">Zeichenerklärung</h3>
				<ul class="mt-4 space-y-3 text-lg">
					<li class="flex items-center gap-3">
						<span class="sitz muster" aria-hidden="true"></span> Frei
					</li>
					<li class="flex items-center gap-3">
						<span class="sitz gewaehlt muster" aria-hidden="true">
							{@render sitzSymbol('gewaehlt')}
						</span>
						Deine Wahl
					</li>
					<li class="flex items-center gap-3">
						<span class="sitz belegt muster" aria-hidden="true">
							{@render sitzSymbol('belegt')}
						</span>
						Belegt
					</li>
					<li class="flex items-center gap-3">
						<span class="sitz rollstuhl muster" aria-hidden="true">
							{@render sitzSymbol('rollstuhl')}
						</span>
						Rollstuhlplatz mit Platz für eine Begleitperson
					</li>
				</ul>

				<div class="mt-7 border-t border-white/10 pt-6">
					<p class="text-leise">Deine Plätze</p>
					<p class="font-display text-4xl font-bold">
						{plaetze.length ? plaetze.join(', ') : 'noch keine'}
					</p>
					<p class="mt-1 text-lg">{zusammenfassung(plaetze)}</p>
				</div>

				<!-- Live-Bereich: Der Screenreader liest jede Änderung vor, ohne dass der Fokus springt. -->
				<p role="status" class="sr-only">{meldung}</p>

				<a
					href="#kasse"
					class="mt-7 block rounded-full bg-birne px-6 py-3.5 text-center text-lg font-bold text-kino-0 transition-colors hover:bg-licht"
				>
					Weiter zur Kasse
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	/* Der Saal: oben das Licht der Leinwand, unten Dunkelheit */
	.licht {
		position: absolute;
		inset: 0;
		z-index: -1;
		background: radial-gradient(
			ellipse 60% 45% at 38% 32%,
			rgb(220 230 255 / 0.13),
			transparent 70%
		);
	}

	.leinwand {
		position: relative;
		margin: 0 auto 2.75rem;
		width: min(100%, 34rem);
		height: 12px;
		border-radius: 50% 50% 0 0 / 100% 100% 0 0;
		background: linear-gradient(#ffffff, var(--color-leinwand));
		box-shadow:
			0 0 30px 6px rgb(220 230 255 / 0.55),
			0 30px 120px 40px rgb(220 230 255 / 0.12);
	}
	.leinwand span {
		position: absolute;
		top: 1.3rem;
		left: 0;
		right: 0;
		text-align: center;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.45em;
		text-transform: uppercase;
		color: var(--color-leise);
	}

	/* 3D: Die vorderen Reihen sind weiter weg, die hinteren näher. Wie im echten Saal. */
	/*
	  Ein Sitzplan ist zweidimensional (Ausnahme in WCAG 1.4.10).
	  Wenn er bei 320 px oder großer Schrift nicht passt, scrollt nur der Plan zur Seite, nicht die ganze Seite.
	*/
	.perspektive {
		perspective: 900px;
		overflow-x: auto;
		padding: 4px 2px 10px;
	}
	.raster {
		width: fit-content;
		margin: 0 auto;
	}
	/* Nur auf großen Bildschirmen kippen: Am Handy würden die Sitze sonst kleiner als 24 px wirken. */
	@media (min-width: 640px) {
		.raster {
			transform: rotateX(24deg);
			transform-origin: 50% 0;
		}
	}

	.gang {
		margin-left: 0.75rem;
	}
	@media (min-width: 640px) {
		.gang {
			margin-left: 1.5rem;
		}
	}

	.sitz {
		display: grid;
		place-items: center;
		/* 26 bis 36 px: immer größer als die 24 px aus WCAG 2.5.8, auch am Handy */
		width: clamp(1.625rem, 6.6vw, 2.25rem);
		height: clamp(1.625rem, 6.6vw, 2.25rem);
		border: 2px solid #5b6aa0; /* 3.5:1 zum Hintergrund (WCAG 1.4.11) */
		border-radius: 0.75rem 0.75rem 0.3rem 0.3rem; /* oben rund wie eine Sitzlehne */
		background: linear-gradient(180deg, #2f3d6e, #1b2546);
		box-shadow: inset 0 -5px 0 rgb(0 0 0 / 0.35);
		color: var(--color-licht);
	}
	button.sitz:hover {
		border-color: var(--color-birne);
	}
	.sitz svg {
		width: 62%;
		height: 62%;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.sitz svg.rolli {
		stroke-width: 1.7;
	}
	.sitz svg.rolli circle {
		fill: currentColor;
		stroke: none;
	}

	.gewaehlt {
		background: var(--color-birne);
		border-color: #fff0c2;
		color: var(--color-kino-0);
		box-shadow:
			inset 0 -5px 0 rgb(0 0 0 / 0.15),
			0 0 22px rgb(255 194 75 / 0.65);
	}

	/* Belegt: schräge Streifen und ein X. Erkennbar auch ohne Farben. */
	.belegt {
		border-color: #34416d;
		color: #8d96b0;
		background: repeating-linear-gradient(45deg, #1a2140 0 4px, #10162c 4px 8px);
		box-shadow: none;
		cursor: not-allowed;
	}
	button.belegt:hover {
		border-color: #34416d;
	}

	.rollstuhl:not(.gewaehlt) {
		border-style: dashed;
		border-color: var(--color-leinwand);
	}

	.muster {
		flex-shrink: 0;
		width: 2.25rem;
		height: 2.25rem;
	}
</style>
