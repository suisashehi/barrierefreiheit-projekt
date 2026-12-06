<!--
  Das Punkto-Zeichen: eine Braille-Zelle mit dem Buchstaben "p" (Punkte 1, 2, 3 und 4).
  Die Punkte sind Lichtpunkte in Gold auf Tinte, umrahmt vom goldenen Fokus-Ring mit klaren Kanten.
  Punkt 5 und 6 sind leer, aber als Ring angedeutet.
  - Nur Deko (aria-hidden). Der Name steht immer als echter Text daneben oder im Link-Namen.
  - belebt: Die Punkte tauchen nacheinander auf (nur mit Bewegung).
-->
<script>
	let { groesse = '2.6rem', belebt = false } = $props();
	const erhoben = [
		[25, 21],
		[25, 32],
		[25, 43],
		[39, 21]
	];
	const leer = [
		[39, 32],
		[39, 43]
	];
</script>

<svg
	viewBox="0 0 64 64"
	class="zeichen"
	class:belebt
	style:width={groesse}
	style:height={groesse}
	aria-hidden="true"
	focusable="false"
>
	<rect class="ring" x="3" y="3" width="58" height="58" />
	<rect class="kachel" x="10" y="10" width="44" height="44" />
	{#each erhoben as [x, y], i (i)}
		<circle class="punkt" cx={x} cy={y} r="4.8" style:--i={i} />
	{/each}
	{#each leer as [x, y], i (i)}
		<circle class="leer" cx={x} cy={y} r="3" />
	{/each}
</svg>

<style>
	.zeichen {
		flex-shrink: 0;
		overflow: visible;
	}
	.ring {
		fill: none;
		stroke: var(--color-signal);
		stroke-width: 5;
		transform-box: fill-box;
		transform-origin: center;
	}
	.kachel {
		fill: var(--color-tusche);
	}
	.punkt {
		fill: var(--color-signal);
		transform-box: fill-box;
		transform-origin: center;
	}
	.leer {
		fill: none;
		stroke: var(--color-signal);
		stroke-width: 1.4;
		opacity: 0.6;
	}
	@media (prefers-reduced-motion: no-preference) {
		.belebt .punkt {
			animation: tauchen 0.6s cubic-bezier(0.3, 1.6, 0.5, 1) calc(0.35s + var(--i) * 0.12s) both;
		}
		.belebt .ring {
			animation: rahmen 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
		}
	}
	@keyframes tauchen {
		from {
			transform: scale(0);
		}
	}
	@keyframes rahmen {
		from {
			opacity: 0;
			transform: scale(1.25);
		}
	}
	@media (forced-colors: active) {
		.ring {
			stroke: CanvasText;
		}
		.kachel {
			fill: Canvas;
			stroke: CanvasText;
			stroke-width: 2;
		}
		.punkt,
		.leer {
			fill: CanvasText;
		}
	}
</style>
