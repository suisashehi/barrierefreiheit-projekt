<!--
  Seitenpanel mit zwei Tabs: Prüfbericht und Screenreader.
  Die Tabs folgen dem ARIA-Muster "Tabs" vom W3C:
  role="tablist", role="tab" mit aria-selected, Pfeiltasten zum Wechseln.
-->
<script>
	import { tick } from 'svelte';
	import { labor } from './labor.svelte.js';
	import Bericht from './Bericht.svelte';
	import Leser from './Leser.svelte';

	const tabs = [
		{ id: 'bericht', text: 'Prüfbericht' },
		{ id: 'leser', text: 'Screenreader' }
	];

	let titel = $state();
	let vorherFokus = null;
	let warOffen = false;

	// Beim Öffnen: Fokus ins Panel. Beim Schließen: Fokus zurück zur Taste, die es geöffnet hat.
	$effect(() => {
		const offen = Boolean(labor.panel);
		if (offen && !warOffen) {
			vorherFokus = document.activeElement;
			tick().then(() => titel?.focus());
		}
		if (!offen && warOffen) vorherFokus?.focus?.();
		warOffen = offen;
	});

	function schliessen() {
		labor.panel = null;
	}

	function tabTaste(e, index) {
		const richtung = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
		if (!richtung) return;
		e.preventDefault();
		const neu = tabs[(index + richtung + tabs.length) % tabs.length];
		labor.panel = neu.id;
		tick().then(() => document.getElementById(`tab-${neu.id}`)?.focus());
	}

	function fensterTaste(e) {
		if (e.key === 'Escape' && labor.panel) schliessen();
	}
</script>

<svelte:window onkeydown={fensterTaste} />

{#if labor.panel}
	<aside
		id="labor-panel"
		aria-labelledby="labor-panel-titel"
		class="fixed top-3 right-3 z-[60] flex w-[min(460px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-kino-3 bg-kino-1 text-licht shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
		style:bottom="{labor.dockHoehe + 12}px"
	>
		<div
			class="flex items-center justify-between gap-3 border-b-4 border-leit bg-nacht px-5 py-3 text-white"
		>
			<h2
				id="labor-panel-titel"
				tabindex="-1"
				bind:this={titel}
				class="font-display text-3xl font-extrabold"
			>
				Labor
			</h2>
			<button
				type="button"
				class="rounded-full border-2 border-nacht px-4 py-1 text-sm font-bold hover:bg-white"
				onclick={schliessen}
			>
				Schließen
			</button>
		</div>

		<div role="tablist" aria-label="Werkzeuge" class="flex border-b border-white/10">
			{#each tabs as tab, i (tab.id)}
				<button
					type="button"
					role="tab"
					id="tab-{tab.id}"
					aria-selected={labor.panel === tab.id}
					aria-controls="tabinhalt"
					tabindex={labor.panel === tab.id ? 0 : -1}
					class="flex-1 border-b-4 px-4 py-3 font-bold {labor.panel === tab.id
						? 'border-birne text-licht'
						: 'border-transparent text-leise'}"
					onclick={() => (labor.panel = tab.id)}
					onkeydown={(e) => tabTaste(e, i)}
				>
					{tab.text}
				</button>
			{/each}
		</div>

		<div
			id="tabinhalt"
			role="tabpanel"
			aria-labelledby="tab-{labor.panel}"
			tabindex="0"
			class="flex-1 overflow-y-auto px-5 py-4"
		>
			{#if labor.panel === 'bericht'}
				<Bericht />
			{:else}
				<Leser />
			{/if}
		</div>
	</aside>
{/if}
