<!-- Gelber Rahmen um ein Element. Zeigt, wo ein Fehler ist oder was der Screenreader gerade liest. -->
<script>
	import { labor } from './labor.svelte.js';

	let box = $state(null);

	$effect(() => {
		const m = labor.markierung;
		if (!m?.el?.isConnected) {
			box = null;
			return;
		}

		const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
		m.el.scrollIntoView({ block: 'center', behavior: ruhig ? 'auto' : 'smooth' });

		// Der Rahmen folgt dem Element, auch während die Seite scrollt.
		let bild;
		const folgen = () => {
			const r = m.el.getBoundingClientRect();
			box = { x: r.left, y: r.top, b: r.width, h: r.height };
			bild = requestAnimationFrame(folgen);
		};
		folgen();

		const ende = m.bleibt ? null : setTimeout(() => (labor.markierung = null), 2800);
		return () => {
			cancelAnimationFrame(bild);
			clearTimeout(ende);
		};
	});
</script>

{#if box}
	<div
		class="pointer-events-none fixed z-[45] rounded-md border-4 border-leit shadow-[0_0_0_3px_#142038,0_0_0_9999px_rgb(20_32_56/0.25)]"
		style:left="{box.x - 7}px"
		style:top="{box.y - 7}px"
		style:width="{Math.max(box.b, 8) + 14}px"
		style:height="{Math.max(box.h, 8) + 14}px"
		aria-hidden="true"
	>
		{#if labor.markierung?.text}
			<span
				class="absolute -top-8 left-0 rounded bg-nacht px-2 py-1 font-mono text-xs whitespace-nowrap text-leit"
			>
				{labor.markierung.text}
			</span>
		{/if}
	</div>
{/if}
