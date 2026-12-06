<!--
  VORHER: Sitzplan.
  - 60 <div> mit onclick: nur mit Maus
  - Grün = frei, Rot = belegt. Bei Rot-Grün-Schwäche sieht beides gleich aus
  - Sitze sind nur 16 x 16 Pixel groß
  - Leinwand ohne Text, Rollstuhlplätze nicht markiert
  - keine Rückmeldung für den Screenreader
-->
<script>
	import { sitzplan } from '#lib/daten/sitze.js';
	import { filmMitId } from '#lib/daten/filme.js';

	let { vorstellung, plaetze = $bindable() } = $props();

	const film = $derived(filmMitId(vorstellung.filmId));
	const plan = $derived(sitzplan(`${vorstellung.filmId}-${vorstellung.zeit}`));

	function waehle(sitz) {
		if (sitz.belegt) return;
		plaetze = plaetze.includes(sitz.id)
			? plaetze.filter((p) => p !== sitz.id)
			: [...plaetze, sitz.id];
	}
</script>

<div id="sitzplatz" class="bg-kino-1">
	<div class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
		<h2 class="font-display text-7xl font-extrabold">Sitzplatz</h2>
		<p class="text-[13px] text-white/30">{film.titel}, {vorstellung.zeit}</p>

		<div class="mt-16 flex flex-wrap items-start justify-center gap-16">
			<div data-hinweis="sitze">
				<div
					class="mx-auto mb-10 h-2.5 w-72 rounded-t-full bg-white shadow-[0_0_30px_6px_rgb(220_230_255/0.5)]"
				></div>
				{#each plan as reihe (reihe.name)}
					<div class="flex justify-center gap-1 py-0.5">
						{#each reihe.sitze as sitz (sitz.id)}
							<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
							<div
								class="size-4 cursor-pointer rounded-sm {plaetze.includes(sitz.id)
									? 'bg-blue-500'
									: sitz.belegt
										? 'bg-red-500'
										: 'bg-green-500'}"
								class:ml-4={sitz.nummer === 6}
								onclick={() => waehle(sitz)}
							></div>
						{/each}
					</div>
				{/each}
			</div>

			<div class="space-y-1.5 text-xs text-white/30">
				<p class="flex items-center gap-2">
					<span class="size-2.5 rounded-full bg-green-500"></span> frei
				</p>
				<p class="flex items-center gap-2">
					<span class="size-2.5 rounded-full bg-red-500"></span> belegt
				</p>
				<p class="flex items-center gap-2">
					<span class="size-2.5 rounded-full bg-blue-500"></span> gewählt
				</p>
				<p class="pt-3 text-sm text-white/40">{plaetze.length} Tickets</p>
			</div>
		</div>
	</div>
</div>
