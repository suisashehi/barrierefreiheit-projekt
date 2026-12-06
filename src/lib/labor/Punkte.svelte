<!--
  Punkte als Ring, wie bei Lighthouse. Die Zahl zählt hoch, wenn sie sich ändert.
  Bei "reduzierte Bewegung" springt sie sofort auf den neuen Wert.
-->
<script>
	import { Tween, prefersReducedMotion } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	let { wert, groesse = 44, dunkel = false } = $props();

	const anzeige = new Tween(0, { easing: cubicOut });

	$effect(() => {
		anzeige.set(wert ?? 0, { duration: prefersReducedMotion.current ? 0 : 1100 });
	});

	const UMFANG = 2 * Math.PI * 16;
	const farbe = $derived(
		(wert ?? 0) >= 90 ? 'var(--color-gruen)' : (wert ?? 0) >= 50 ? '#9a6700' : 'var(--color-samt)'
	);
	const farbeDunkel = $derived(
		(wert ?? 0) >= 90
			? 'var(--color-mint)'
			: (wert ?? 0) >= 50
				? 'var(--color-birne)'
				: 'var(--color-rot)'
	);
</script>

<span
	class="relative inline-grid place-items-center"
	style:width="{groesse}px"
	style:height="{groesse}px"
>
	<svg viewBox="0 0 40 40" class="absolute inset-0 -rotate-90" aria-hidden="true">
		<circle
			cx="20"
			cy="20"
			r="16"
			fill="none"
			stroke-width="4"
			class={dunkel ? 'stroke-white/12' : 'stroke-nacht/15'}
		/>
		<circle
			cx="20"
			cy="20"
			r="16"
			fill="none"
			stroke-width="4"
			stroke-linecap="round"
			stroke={dunkel ? farbeDunkel : farbe}
			stroke-dasharray="{(anzeige.current / 100) * UMFANG} {UMFANG}"
		/>
	</svg>
	<span
		class="relative font-display leading-none font-extrabold"
		style:font-size="{groesse * 0.42}px"
	>
		{wert === undefined ? '…' : Math.round(anzeige.current)}
	</span>
</span>
