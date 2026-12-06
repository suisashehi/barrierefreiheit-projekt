<!--
  Screenreader-Ansicht: zeigt und spricht, was ein Screenreader auf der Seite "sieht".
  Ähnlich wie der Rotor in VoiceOver oder die Elementliste in NVDA.
-->
<script>
	import { labor, markiere } from './labor.svelte.js';
	import { lesebaum } from './lesebaum.js';
	import { sprich, verstummen, kannSprechen } from './sprache.js';
	import StimmenHinweis from '#lib/zugang/StimmenHinweis.svelte';

	const ANSICHTEN = {
		alles: { text: 'Alles der Reihe nach', passt: () => true },
		ueberschriften: { text: 'Überschriften', passt: (e) => e.rolle === 'heading' },
		landmarks: { text: 'Bereiche (Landmarks)', passt: (e) => e.art === 'landmark' },
		links: { text: 'Links', passt: (e) => e.rolle === 'link' },
		tasten: { text: 'Tasten', passt: (e) => e.rolle === 'button' },
		formular: {
			text: 'Formularfelder',
			passt: (e) => ['textbox', 'checkbox', 'radio', 'combobox'].includes(e.rolle)
		},
		bilder: { text: 'Bilder', passt: (e) => e.rolle === 'img' }
	};

	let ansicht = $state('alles');
	let mitStimme = $state(true);
	let laeuft = $state(false);
	let aktiv = $state(-1);

	// Bei jeder Änderung der Seite (labor.stand) neu einlesen.
	const alle = $derived.by(() => {
		labor.stand;
		const root = document.getElementById('buehne-inhalt');
		return root ? lesebaum(root) : [];
	});
	const liste = $derived(alle.filter(ANSICHTEN[ansicht].passt));
	const probleme = $derived(alle.filter((e) => e.problem).length);
	const zaehle = (rolle) => alle.filter((e) => e.rolle === rolle).length;

	async function vorlesen(eintrag) {
		verstummen();
		markiere(eintrag.el, eintrag.rolleText);
		if (mitStimme) await sprich(eintrag.sprechtext);
	}

	async function allesVorlesen() {
		laeuft = true;
		const reihe = liste;
		for (let i = 0; i < reihe.length && laeuft; i++) {
			aktiv = i;
			markiere(reihe[i].el, reihe[i].rolleText, true);
			if (mitStimme) await sprich(reihe[i].sprechtext);
			else await new Promise((weiter) => setTimeout(weiter, 900));
		}
		stoppen();
	}

	function stoppen() {
		laeuft = false;
		aktiv = -1;
		verstummen();
		labor.markierung = null;
	}

	// Panel zu oder anderer Tab: Stimme aus.
	$effect(() => stoppen);

	// Der gerade gelesene Eintrag soll in der Liste sichtbar bleiben.
	$effect(() => {
		if (aktiv >= 0)
			document.querySelector('[data-leser-aktiv="true"]')?.scrollIntoView({ block: 'nearest' });
	});
</script>

<p class="text-[15px]">
	So ungefähr liest ein Screenreader diese Seite. Er sieht kein Design, nur
	<strong>Name, Rolle und Zustand</strong> von jedem Element.
</p>

<dl class="mt-4 grid grid-cols-4 gap-2 text-center">
	<div class="rounded-2xl bg-kino-2 py-2.5">
		<dt class="text-xs text-leise">Überschriften</dt>
		<dd class="font-display text-3xl font-bold">{zaehle('heading')}</dd>
	</div>
	<div class="rounded-2xl bg-kino-2 py-2.5">
		<dt class="text-xs text-leise">Links</dt>
		<dd class="font-display text-3xl font-bold">{zaehle('link')}</dd>
	</div>
	<div class="rounded-2xl bg-kino-2 py-2.5">
		<dt class="text-xs text-leise">Tasten</dt>
		<dd class="font-display text-3xl font-bold">{zaehle('button')}</dd>
	</div>
	<div class="rounded-2xl py-2.5 {probleme ? 'bg-rot text-kino-0' : 'bg-mint text-kino-0'}">
		<dt class="text-xs">Probleme</dt>
		<dd class="font-display text-3xl font-bold">{probleme}</dd>
	</div>
</dl>

<div class="mt-4 flex flex-wrap items-end gap-3">
	<div class="flex-1">
		<label for="leser-ansicht" class="block text-sm font-bold">Anzeigen</label>
		<select
			id="leser-ansicht"
			bind:value={ansicht}
			class="w-full rounded-full border-2 border-kino-3 bg-kino-2 px-3 py-1.5 text-licht"
		>
			{#each Object.entries(ANSICHTEN) as [wert, a] (wert)}
				<option value={wert}>{a.text}</option>
			{/each}
		</select>
	</div>
	{#if laeuft}
		<button
			type="button"
			class="rounded-full bg-rot px-5 py-2 font-bold text-kino-0"
			onclick={stoppen}
		>
			Stopp
		</button>
	{:else}
		<button
			type="button"
			class="rounded-full bg-leit px-5 py-2 font-bold text-nacht"
			onclick={allesVorlesen}
		>
			Vorlesen
		</button>
	{/if}
</div>

{#if kannSprechen()}
	<label class="mt-3 flex items-center gap-2 text-[15px]">
		<input type="checkbox" bind:checked={mitStimme} class="size-5 accent-birne" />
		Mit Stimme (Lautsprecher an)
	</label>
	<div class="mt-2"><StimmenHinweis /></div>
{/if}

<ol class="mt-4 space-y-1" aria-label="Was der Screenreader liest">
	{#each liste as eintrag, i (i)}
		<li data-leser-aktiv={aktiv === i}>
			<button
				type="button"
				class="flex w-full items-start gap-2 rounded-xl px-2.5 py-1.5 text-left text-[15px] hover:bg-kino-2 {aktiv ===
				i
					? 'bg-leit text-nacht'
					: ''} {eintrag.problem ? 'ring-1 ring-rot/50' : ''}"
				onclick={() => vorlesen(eintrag)}
			>
				<span
					class="mt-0.5 shrink-0 rounded px-1.5 py-0.5 font-mono text-xs {eintrag.art === 'text'
						? 'bg-kino-2 text-leise'
						: 'bg-leinwand text-nacht'}"
				>
					{eintrag.rolleText}
				</span>
				<span class="min-w-0 flex-1 break-words">
					{eintrag.name || '(ohne Namen)'}
					{#if eintrag.zustaende.length}
						<span class="opacity-75">, {eintrag.zustaende.join(', ')}</span>
					{/if}
					{#if eintrag.problem}
						<span class="block text-sm font-bold text-rot">{eintrag.problem}</span>
					{/if}
				</span>
			</button>
		</li>
	{:else}
		<li class="text-leise">Hier gibt es nichts zu lesen.</li>
	{/each}
</ol>
