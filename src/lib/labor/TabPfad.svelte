<!--
  Zeigt die Tab-Reihenfolge als Pfad über der Seite.
  Nummern = Reihenfolge beim Drücken von Tab.
  Rot gestrichelt = sieht klickbar aus, ist mit der Tastatur aber nicht erreichbar.
-->
<script>
	import { labor } from './labor.svelte.js';
	import { tabReihenfolge, nurMitMaus } from './tastatur.js';

	let { buehne, inhalt } = $props();

	let stopps = $state.raw([]);
	let nurMaus = $state.raw([]);
	let hoehe = $state(0);

	/** Position eines Elements relativ zur Bühne (nicht zum Fenster). */
	function lage(el) {
		const b = buehne.getBoundingClientRect();
		const r = el.getBoundingClientRect();
		return { x: r.left - b.left, y: r.top - b.top, b: r.width, h: r.height };
	}

	$effect(() => {
		labor.stand; // neu rechnen, wenn sich die Seite ändert
		stopps = tabReihenfolge(inhalt).map((el, i) => ({
			nr: i + 1,
			positiv: el.tabIndex > 0,
			...lage(el)
		}));
		nurMaus = nurMitMaus(inhalt).map((el, i) => ({ id: i, ...lage(el) }));
		hoehe = buehne.scrollHeight;
	});

	// Linie von der Mitte eines Stopps zum nächsten
	const pfad = $derived(stopps.map((s) => `${s.x + s.b / 2},${s.y + s.h / 2}`).join(' '));
</script>

<div class="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
	<svg class="absolute top-0 left-0 w-full" height={hoehe}>
		<polyline
			points={pfad}
			fill="none"
			stroke="#000"
			stroke-width="6"
			stroke-linejoin="round"
			opacity="0.3"
		/>
		<polyline
			points={pfad}
			fill="none"
			stroke="#ffd21f"
			stroke-width="2.5"
			stroke-dasharray="7 5"
			stroke-linejoin="round"
		/>
	</svg>

	{#each nurMaus as m (m.id)}
		<div
			class="absolute rounded-sm border-2 border-dashed border-rot bg-rot/15"
			style:left="{m.x}px"
			style:top="{m.y}px"
			style:width="{m.b}px"
			style:height="{m.h}px"
		>
			{#if m.b >= 56}
				<span
					class="absolute -top-6 left-0 rounded bg-rot px-1.5 py-0.5 text-xs font-bold text-kino-0"
				>
					nur Maus
				</span>
			{/if}
		</div>
	{/each}

	{#each stopps as s (s.nr)}
		<div
			class="absolute rounded-md border-2 border-leit/70"
			style:left="{s.x}px"
			style:top="{s.y}px"
			style:width="{Math.max(s.b, 4)}px"
			style:height="{Math.max(s.h, 4)}px"
		></div>
		<span
			class="absolute grid h-7 min-w-7 place-items-center rounded-full px-1 font-mono text-xs font-bold shadow {s.positiv
				? 'bg-samt text-white'
				: 'bg-leit text-nacht'}"
			style:left="{Math.max(s.x - 12, 2)}px"
			style:top="{Math.max(s.y - 12, 2)}px"
		>
			{s.nr}
		</span>
	{/each}
</div>

<p
	class="fixed left-4 z-[46] max-w-xs rounded-2xl border-2 border-leit bg-kino-1 px-4 py-3 text-sm text-licht shadow-lg"
	style:bottom="{labor.dockHoehe + 12}px"
>
	<strong class="block text-base">Tab-Reihenfolge</strong>
	{stopps.length} Tab-Stopps.
	{#if nurMaus.length}
		<span class="font-bold text-rot">{nurMaus.length} Elemente gehen nur mit der Maus.</span>
	{:else}
		Alles ist mit der Tastatur erreichbar.
	{/if}
	{#if stopps.some((s) => s.positiv)}
		<span class="mt-1 block">Rote Nummer: positiver tabindex springt nach vorne.</span>
	{/if}
</p>
