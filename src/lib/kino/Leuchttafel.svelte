<!--
  Die Leuchttafel vor dem Kino: Glühbirnen rundherum, Steckbuchstaben in der Mitte.

  Barrierefreiheit:
  - Jeder Buchstabe ist ein eigenes <span>. Ein Screenreader liest dann oft "N", "A", "C", "H" ...
    Mit barrierefrei = true bekommt die Tafel aria-hidden und der Satz steht einmal als sr-only Text da.
  - Die Glühbirnen gehen beim Laden einmal nacheinander an. Das dauert unter 5 Sekunden (WCAG 2.2.2).
    Mit endlos = true (Vorher-Version) blinken sie ohne Ende. Das ist ein Fehler.
  - Bei "reduzierte Bewegung" bewegt sich gar nichts.
-->
<script>
	let { zeilen, satz = '', barrierefrei = false, endlos = false } = $props();

	const OBEN = 18;
	const SEITE = 5;

	// Kleine, aber immer gleiche "Unordnung", damit es wie von Hand gesteckt aussieht.
	const drehung = (z, i) => (((z * 7 + i * 13) % 9) - 4) * 0.5;
	const versatz = (z, i) => (((z * 5 + i * 11) % 5) - 2) * 0.7;
	const woerter = (zeile) => zeile.split(' ').map((wort) => [...wort]);
</script>

{#snippet birnen(anzahl, start, richtung)}
	<div class="birnen {richtung}">
		{#each { length: anzahl }, i (i)}
			<span class="birne" style:--i={start + i}></span>
		{/each}
	</div>
{/snippet}

{#if barrierefrei}
	<p class="sr-only">{satz}</p>
{/if}

<div class="rahmen" class:endlos aria-hidden={barrierefrei ? 'true' : undefined}>
	{@render birnen(OBEN, 0, 'zeile-birnen')}
	<div class="mitte">
		{@render birnen(SEITE, OBEN * 2 + SEITE, 'spalte-birnen')}
		<div class="tafel">
			{#each zeilen as zeile, z (z)}
				<p class="zeile">
					{#each woerter(zeile) as wort, w (w)}
						<span class="wort">
							{#each wort as zeichen, i (i)}
								<span
									class="buchstabe"
									style:transform="rotate({drehung(z, i + w * 4)}deg) translateY({versatz(
										z,
										i + w
									)}px)"
								>
									{zeichen}
								</span>
							{/each}
						</span>
					{/each}
				</p>
			{/each}
		</div>
		{@render birnen(SEITE, OBEN, 'spalte-birnen')}
	</div>
	{@render birnen(OBEN, OBEN + SEITE, 'zeile-birnen')}
</div>

<style>
	.rahmen {
		position: relative;
		padding: 0.9rem;
		border-radius: 18px;
		background: linear-gradient(180deg, #30343e, #15171d 60%, #0d0f13);
		box-shadow:
			0 0 0 1px rgb(255 255 255 / 0.06) inset,
			0 40px 90px rgb(0 0 0 / 0.65),
			0 0 140px rgb(255 194 75 / 0.16);
	}

	.zeile-birnen,
	.spalte-birnen {
		display: flex;
		justify-content: space-between;
	}
	.zeile-birnen {
		padding: 0 0.35rem;
	}
	.spalte-birnen {
		flex-direction: column;
		padding: 0.6rem 0;
	}
	.mitte {
		display: flex;
		gap: 0.7rem;
		margin: 0.7rem 0;
	}

	.birne {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 35%, #fffbe8, var(--color-birne) 45%, #b06a00 100%);
		box-shadow:
			0 0 8px 2px rgb(255 194 75 / 0.7),
			0 0 22px 4px rgb(255 194 75 / 0.25);
	}

	.tafel {
		flex: 1;
		/* Die Buchstaben richten sich nach der Breite der Tafel. So passt sie auch bei 200 % Text-Zoom. */
		container-type: inline-size;
		min-width: 0;
		padding: 1rem 1.1rem;
		border-radius: 6px;
		/* Rillen wie bei einer echten Steckbuchstaben-Tafel */
		background: repeating-linear-gradient(to bottom, #1c1f26 0 4px, #101217 4px 6px);
		box-shadow: inset 0 0 50px rgb(0 0 0 / 0.75);
	}

	.zeile {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		column-gap: 0.55em;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: min(clamp(1.4rem, 3.2vw, 2.7rem), 10cqi);
		line-height: 1.3;
		text-transform: uppercase; /* nur optisch, im DOM bleibt normale Schreibweise */
		color: #fdf8ec;
		text-shadow:
			0 2px 0 rgb(0 0 0 / 0.7),
			0 0 18px rgb(255 214 140 / 0.35);
	}
	.zeile:last-child {
		color: var(--color-birne);
	}
	.wort {
		display: inline-flex;
		white-space: nowrap;
	}
	.buchstabe {
		display: inline-block;
		min-width: 0.6em;
		text-align: center;
	}

	/* Einmal beim Laden: eine Birne nach der anderen geht an. Insgesamt unter 3 Sekunden. */
	@media (prefers-reduced-motion: no-preference) {
		.birne {
			animation: anschalten 0.5s ease-out calc(var(--i) * 45ms) 1 both;
		}
		/* Vorher-Version: Lauflicht ohne Ende und ohne Pause-Taste (Fehler, WCAG 2.2.2) */
		.endlos .birne {
			animation: lauflicht 0.9s steps(1) calc(var(--i) * 0.15s) infinite;
		}
	}

	@keyframes anschalten {
		from {
			opacity: 0.15;
			box-shadow: none;
		}
	}
	@keyframes lauflicht {
		50% {
			opacity: 0.2;
			box-shadow: none;
		}
	}
</style>
