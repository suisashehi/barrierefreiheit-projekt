<!--
  Toggletip: kleine Info-Taste mit Erklärung (Muster von Heydon Pickering).
  Die Erklärung kommt in einen Live-Bereich. So liest der Screenreader sie beim Öffnen vor.
  Escape oder ein Klick daneben schließt sie.
-->
<script>
	import { t } from '#lib/i18n';
	let { begriff, children } = $props();
	let offen = $state(false);
	let wurzel;
	// Lage der Erklärung: zentriert unter der Taste, aber nie über den Bildschirmrand hinaus
	let links = $state(0);
	let breite = $state(288);

	function umschalten() {
		offen = !offen;
		if (!offen) return;
		const r = wurzel.getBoundingClientRect();
		const rand = 12;
		const frei = document.documentElement.clientWidth;
		breite = Math.min(288, frei - rand * 2);
		const mitte = r.left + r.width / 2;
		const start = Math.max(rand, Math.min(frei - rand - breite, mitte - breite / 2));
		links = start - r.left;
	}

	function fensterTaste(e) {
		if (e.key === 'Escape') offen = false;
	}
	function fensterKlick(e) {
		if (!wurzel?.contains(e.target)) offen = false;
	}
</script>

<svelte:window onkeydown={fensterTaste} onclick={fensterKlick} />

<span bind:this={wurzel} class="relative inline-block align-middle">
	<button
		type="button"
		class="grid size-7 place-items-center rounded-full border-2 border-akzent text-sm font-extrabold text-akzent"
		aria-expanded={offen}
		onclick={umschalten}
	>
		<span aria-hidden="true">?</span>
		<span class="sr-only">{t('infotipp.frage', { begriff })}</span>
	</button>
	<span
		role="status"
		class="absolute top-9 z-30"
		style:left="{links}px"
		style:width={offen ? `${breite}px` : '0px'}
	>
		{#if offen}
			<span
				class="feld-papier block border border-rand-stark p-4 text-left text-base leading-normal font-normal tracking-normal shadow-2xl shadow-[var(--schatten-2)]"
			>
				<strong class="block">{begriff}</strong>
				{@render children()}
			</span>
		{/if}
	</span>
</span>
