<!--
  Kleine Markierungen direkt an den Stellen der Seite.
  Vorher: rotes "!" für ein Problem. Nachher: grünes Häkchen für die Lösung.
-->
<script>
	import { labor } from './labor.svelte.js';
	import { hinweise } from '#lib/daten/hinweise.js';

	let { buehne, inhalt } = $props();

	let punkte = $state.raw([]);
	let offen = $state(null);
	let breite = $state(0);

	$effect(() => {
		labor.stand;
		const b = buehne.getBoundingClientRect();
		breite = b.width;
		punkte = [...inhalt.querySelectorAll('[data-hinweis], [data-loesung]')]
			.map((el) => {
				const r = el.getBoundingClientRect();
				const id = el.dataset.hinweis ?? el.dataset.loesung;
				if (!hinweise[id] || (!r.width && !r.height)) return null;
				return {
					id,
					istProblem: Boolean(el.dataset.hinweis),
					x: Math.min(Math.max(r.right - b.left - 16, 4), b.width - 36),
					y: Math.max(r.top - b.top - 14, 4),
					...hinweise[id]
				};
			})
			.filter(Boolean);
	});

	function taste(e) {
		if (e.key === 'Escape') offen = null;
	}
</script>

<svelte:window onkeydown={taste} />

<div class="pointer-events-none absolute inset-0 z-30">
	{#each punkte as p (p.id)}
		<!-- Der offene Hinweis liegt über den anderen Markierungen -->
		<div
			class="pointer-events-auto absolute"
			class:z-10={offen === p.id}
			style:left="{p.x}px"
			style:top="{p.y}px"
		>
			<button
				type="button"
				class="grid size-8 place-items-center rounded-full border-2 border-white text-base font-extrabold shadow-md {p.istProblem
					? 'bg-samt text-white'
					: 'bg-gruen text-white'}"
				aria-expanded={offen === p.id}
				aria-controls="hinweis-{p.id}"
				onclick={() => (offen = offen === p.id ? null : p.id)}
			>
				<span aria-hidden="true">{p.istProblem ? '!' : '✓'}</span>
				<span class="sr-only">{p.istProblem ? 'Problem' : 'Lösung'}: {p.titel}</span>
			</button>

			{#if offen === p.id}
				<div
					id="hinweis-{p.id}"
					class="absolute top-10 w-80 rounded-md border-2 border-nacht bg-white p-4 text-left text-tinte shadow-xl"
					class:right-0={p.x > breite - 340}
				>
					<p class="font-display text-2xl leading-tight font-bold">{p.titel}</p>
					<p class="mb-2 text-sm font-bold {p.istProblem ? 'text-samt' : 'text-gruen'}">
						{p.regel}
					</p>
					{#if p.istProblem}
						<p class="text-[15px]">{p.problem}</p>
						<p class="mt-2 text-[15px]"><strong>Besser:</strong> {p.loesung}</p>
					{:else}
						<p class="text-[15px]">{p.loesung}</p>
						<p class="mt-2 text-sm text-nebel"><strong>Vorher:</strong> {p.problem}</p>
					{/if}
					<button
						type="button"
						class="mt-3 rounded border-2 border-nacht px-3 py-1 text-sm font-bold"
						onclick={() => (offen = null)}
					>
						Schließen
					</button>
				</div>
			{/if}
		</div>
	{/each}
</div>
