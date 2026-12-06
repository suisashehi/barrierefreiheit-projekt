<!--
  NACHHER: Das Programm.
  - Jeder Film ist ein <article> mit eigener <h3>
  - Plakate haben einen kurzen Alt-Text
  - Die Uhrzeiten sind echte <button> mit aria-pressed ("ausgewählt" / "nicht ausgewählt")
-->
<script>
	import { filme, altersText } from '#lib/daten/filme.js';

	let { vorstellung, onwaehle } = $props();
</script>

<section
	id="programm"
	aria-labelledby="programm-titel"
	class="mx-auto max-w-7xl px-5 py-24 sm:px-8"
>
	<div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
		<h2 id="programm-titel" class="font-display text-6xl font-extrabold wrap-anywhere sm:text-7xl">
			Programm
		</h2>
		<p class="max-w-sm text-lg text-leise">
			Wähle eine Vorstellung. Danach suchst du deinen Platz im Saal aus.
		</p>
	</div>

	<ul class="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
		{#each filme as film, i (film.id)}
			<li>
				<article aria-labelledby="film-{film.id}" class="film">
					<div class="plakat">
						<img src={film.plakat} alt={film.plakatAlt} width="400" height="600" />
					</div>
					<h3 id="film-{film.id}" class="mt-6 font-display text-4xl leading-[0.95] font-bold">
						{film.titel}
					</h3>
					<p class="mt-2 font-bold text-leise" data-loesung={i === 0 ? 'kontrast' : undefined}>
						{film.genre}, {film.dauer} Minuten, {altersText(film.ab)}
					</p>
					<p class="mt-3 text-licht/90">{film.text}</p>

					<div
						role="group"
						aria-labelledby="zeiten-{film.id}"
						class="mt-6"
						data-loesung={i === 0 ? 'karte' : undefined}
					>
						<p id="zeiten-{film.id}" class="sr-only">Vorstellungen für {film.titel}</p>
						<ul class="flex flex-wrap gap-2.5">
							{#each film.zeiten as z (z.zeit)}
								{@const gewaehlt = vorstellung.filmId === film.id && vorstellung.zeit === z.zeit}
								<li>
									<button
										type="button"
										class="zeit"
										aria-pressed={gewaehlt}
										onclick={() => onwaehle(film.id, z.zeit)}
										data-loesung={i === 0 && z.zeit === '20:15' ? 'mehr' : undefined}
									>
										<!-- Sichtbar steht nur "20:15". Der Screenreader hört den ganzen Satz. -->
										<span class="sr-only">{film.titel} um</span>
										<span class="font-display text-3xl leading-none font-bold">{z.zeit}</span>
										<span class="sr-only">Uhr</span>
										{#if z.extra}<span class="mt-1 block text-sm">{z.extra}</span>{/if}
										{#if gewaehlt}<span class="haken" aria-hidden="true">✓</span>{/if}
									</button>
								</li>
							{/each}
						</ul>
					</div>
				</article>
			</li>
		{/each}
	</ul>

	<a
		href="#sitzplatz"
		class="mt-16 inline-block rounded-full bg-birne px-7 py-3.5 text-lg font-bold text-kino-0 transition-colors hover:bg-licht"
	>
		Weiter zur Platzwahl
	</a>
</section>

<style>
	.plakat {
		aspect-ratio: 2 / 3;
		overflow: hidden;
		border-radius: 14px;
		box-shadow:
			0 0 0 1px rgb(255 255 255 / 0.08),
			0 30px 60px rgb(0 0 0 / 0.55);
	}
	.plakat img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Bewegung nur als Antwort auf die Maus, und nur ohne "reduzierte Bewegung" */
	@media (prefers-reduced-motion: no-preference) {
		.plakat {
			transition:
				transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
				box-shadow 0.4s;
		}
		.film:hover .plakat,
		.film:focus-within .plakat {
			transform: translateY(-8px) rotate(-0.6deg);
			box-shadow:
				0 0 0 1px rgb(255 194 75 / 0.4),
				0 40px 80px rgb(0 0 0 / 0.6),
				0 0 70px rgb(255 194 75 / 0.18);
		}
	}

	/* Die Uhrzeit sieht aus wie ein Kinoticket: links ein gestrichelter Abriss. */
	.zeit {
		position: relative;
		display: block;
		min-width: 7.5rem;
		min-height: 52px;
		padding: 0.6rem 2.2rem 0.6rem 1rem;
		text-align: left;
		color: var(--color-licht);
		background: var(--color-kino-2);
		border: 1px solid var(--color-kino-3);
		border-left: 5px dashed var(--color-birne);
		border-radius: 0.6rem;
	}
	.zeit:hover {
		background: var(--color-kino-3);
	}
	/* Gewählt: Farbe UND Häkchen. Nicht nur Farbe (WCAG 1.4.1). */
	.zeit[aria-pressed='true'] {
		background: var(--color-birne);
		border-color: var(--color-birne);
		border-left-color: var(--color-kino-0);
		color: var(--color-kino-0);
		box-shadow: 0 0 30px rgb(255 194 75 / 0.35);
	}
	.haken {
		position: absolute;
		top: 0.45rem;
		right: 0.65rem;
		font-size: 1.2rem;
		font-weight: 800;
	}
</style>
