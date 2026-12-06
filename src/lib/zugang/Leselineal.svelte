<!--
  Leselineal: Ein heller Streifen, der Rest der Seite wird abgedunkelt.
  Hilft beim Lesen mit Leseschwäche, ADHS oder Sehschwäche: Das Auge verliert die Zeile nicht.
  - Folgt der Maus. Mit der Tastatur folgt es dem Fokus.
  - Nur Deko (aria-hidden) und klickt man durch (pointer-events: none).
  - Bewegt wird nur transform: Das läuft auf der Grafikkarte, flüssig mit 60 Bildern pro Sekunde.
  - Ein einziges Element: Der dunkle Rest ist ein riesiger Schatten um den Streifen herum.
-->
<script>
	import { onMount } from 'svelte';
	import { einstellungen } from './einstellungen.svelte.js';

	let y = $state(0);
	let rahmen = 0;

	onMount(() => {
		y = innerHeight / 2;
		const setzen = (neu) => {
			cancelAnimationFrame(rahmen);
			rahmen = requestAnimationFrame(() => (y = neu));
		};
		const maus = (e) => setzen(e.clientY);
		const fokus = (e) => {
			const r = e.target.getBoundingClientRect?.();
			if (r && r.height) setzen(r.top + r.height / 2);
		};
		window.addEventListener('pointermove', maus, { passive: true });
		document.addEventListener('focusin', fokus);
		return () => {
			cancelAnimationFrame(rahmen);
			window.removeEventListener('pointermove', maus);
			document.removeEventListener('focusin', fokus);
		};
	});
</script>

{#if einstellungen.lineal}
	<div class="lineal" aria-hidden="true" style:transform="translateY({y}px) translateY(-50%)"></div>
{/if}

<style>
	.lineal {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 60;
		height: 5.5rem;
		pointer-events: none;
		border-block: 2px solid var(--color-signal);
		box-shadow: 0 0 0 100vmax rgb(6 6 28 / 0.62);
		forced-color-adjust: none;
		will-change: transform;
	}
</style>
