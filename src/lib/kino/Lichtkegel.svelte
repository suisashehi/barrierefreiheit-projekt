<!--
  Der Lichtkegel vom Projektor. Nur Deko (aria-hidden).
  Er blendet beim Laden einmal ein und bleibt dann still stehen.
-->
<div class="kegel" aria-hidden="true">
	<div class="staub"></div>
</div>

<style>
	.kegel {
		position: absolute;
		inset: 0;
		z-index: -5;
		pointer-events: none;
		background: conic-gradient(
			from 180deg at 50% -4%,
			rgb(220 230 255 / 0.17) 0deg,
			rgb(220 230 255 / 0.07) 11deg,
			transparent 21deg,
			transparent 339deg,
			rgb(220 230 255 / 0.07) 349deg,
			rgb(220 230 255 / 0.17) 360deg
		);
		mask-image: linear-gradient(to bottom, #000 0%, #000 35%, transparent 92%);
		mix-blend-mode: screen;
	}

	/* Staub im Licht: feine Punkte, die nicht wandern (keine Endlos-Bewegung) */
	.staub {
		position: absolute;
		inset: 0;
		background-image:
			radial-gradient(circle at 48% 22%, rgb(255 255 255 / 0.5) 0 1px, transparent 1.5px),
			radial-gradient(circle at 53% 34%, rgb(255 255 255 / 0.4) 0 1px, transparent 1.5px),
			radial-gradient(circle at 45% 46%, rgb(255 255 255 / 0.35) 0 1px, transparent 1.5px),
			radial-gradient(circle at 56% 51%, rgb(255 255 255 / 0.3) 0 1px, transparent 1.5px),
			radial-gradient(circle at 50% 12%, rgb(255 255 255 / 0.45) 0 1px, transparent 1.5px),
			radial-gradient(circle at 42% 58%, rgb(255 255 255 / 0.25) 0 1px, transparent 1.5px),
			radial-gradient(circle at 59% 18%, rgb(255 255 255 / 0.35) 0 1px, transparent 1.5px);
	}

	@media (prefers-reduced-motion: no-preference) {
		.kegel {
			animation: einblenden 1.8s ease-out 0.2s both;
		}
	}
	@keyframes einblenden {
		from {
			opacity: 0;
		}
	}
</style>
