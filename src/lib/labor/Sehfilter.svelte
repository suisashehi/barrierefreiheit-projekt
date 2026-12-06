<!--
  Simuliert Sehschwächen.
  Die Farbmatrizen sind von Machado, Oliveira und Fernandes (2009), Stärke 1.0.
  Sie rechnen jede Farbe so um, wie ein Mensch mit dieser Farbsehschwäche sie ungefähr sieht.
-->
<script>
	import { labor } from './labor.svelte.js';

	// Position vom "Loch" beim Tunnelblick. Folgt der Maus und dem Tastatur-Fokus.
	let x = $state(-999);
	let y = $state(-999);

	$effect(() => {
		if (labor.sicht !== 'tunnel') return;
		const maus = (e) => {
			x = e.clientX;
			y = e.clientY;
		};
		const fokus = (e) => {
			const r = e.target.getBoundingClientRect?.();
			if (!r) return;
			x = r.left + r.width / 2;
			y = r.top + r.height / 2;
		};
		window.addEventListener('pointermove', maus);
		document.addEventListener('focusin', fokus);
		return () => {
			window.removeEventListener('pointermove', maus);
			document.removeEventListener('focusin', fokus);
		};
	});
</script>

<svg aria-hidden="true" focusable="false" class="absolute h-0 w-0 overflow-hidden">
	<defs>
		<filter id="sim-protanopie" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="sim-deuteranopie" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="sim-tritanopie" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.303900 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="sim-achromatopsie" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
			/>
		</filter>
	</defs>
</svg>

{#if labor.sicht === 'tunnel'}
	<div
		class="pointer-events-none fixed inset-0 z-[35]"
		aria-hidden="true"
		style:background="radial-gradient(circle at {x}px {y}px, transparent 0, transparent 70px, rgb(6
		8 14 / 0.97) 190px)"
	></div>
{/if}
