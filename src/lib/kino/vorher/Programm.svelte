<!--
  VORHER: Programm.
  - ganze Karte ist ein <div> mit onclick
  - Plakate ohne alt: der Screenreader liest "plakat-01.svg"
  - Uhrzeiten sind <div>, gewählt erkennt man nur an der grünen Farbe
  - grauer Text auf Dunkel, zu wenig Kontrast
  - Überschriften: kein h1, Filmtitel sind <h4>
  - vier Links mit dem Text "mehr..."
-->
<script>
	import { filme } from '#lib/daten/filme.js';

	let { vorstellung, onwaehle } = $props();
</script>

<div id="programm" class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
	<div class="font-display text-7xl font-extrabold">Programm</div>
	<p class="mt-1 text-[13px] text-white/30">Heute, Freitag, 4. Dezember</p>

	<div class="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
		{#each filme as film, i (film.id)}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div
				class="group cursor-pointer"
				onclick={() => onwaehle(film.id, film.zeiten[0].zeit)}
				data-hinweis={i === 0 ? 'karte' : undefined}
			>
				<!-- svelte-ignore a11y_missing_attribute -->
				<img
					src={film.plakat}
					class="aspect-[2/3] w-full rounded-[14px] object-cover shadow-[0_30px_60px_rgb(0_0_0/0.55)] transition group-hover:-translate-y-2"
				/>
				<h4 class="mt-6 font-display text-4xl leading-[0.95] font-bold">{film.titel}</h4>
				<p class="mt-2 text-xs text-white/30" data-hinweis={i === 0 ? 'kontrast' : undefined}>
					{film.genre} | {film.dauer} Min. | FSK {film.ab}
				</p>
				<p class="mt-3 text-sm text-white/35">{film.text}</p>
				<div class="mt-5 flex gap-2">
					{#each film.zeiten as z (z.zeit)}
						{@const gewaehlt = vorstellung.filmId === film.id && vorstellung.zeit === z.zeit}
						<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
						<div
							class="cursor-pointer rounded-md px-3 py-1.5 text-sm {gewaehlt
								? 'bg-green-600 text-white'
								: 'bg-red-900/40 text-red-300/60'}"
							onclick={(e) => {
								e.stopPropagation();
								onwaehle(film.id, z.zeit);
							}}
						>
							{z.zeit}
						</div>
					{/each}
				</div>
				<!-- svelte-ignore a11y_invalid_attribute -->
				<a
					href="#"
					class="mt-3 inline-block text-xs text-white/30 underline"
					onclick={(e) => e.preventDefault()}
					data-hinweis={i === 0 ? 'mehr' : undefined}
				>
					mehr...
				</a>
			</div>
		{/each}
	</div>
</div>
