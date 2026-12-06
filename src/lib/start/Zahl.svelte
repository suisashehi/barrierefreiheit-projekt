<!--
  Zahl wie ein Zählwerk: Jede Ziffer rollt einzeln an ihren Platz, nacheinander.
  - Screenreader hören nur den fertigen Wert (sr-only). Das Zählwerk ist aria-hidden.
  - Ohne JavaScript steht sofort die richtige Zahl da (so ist die Seite vorgerendert).
  - Ohne Bewegung: kein Rollen, die Zahl steht einfach da.
-->
<script>
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { neuAufbau } from '#lib/zugang/bewegung.js';

	import { zahl } from '#lib/i18n';

	let { wert, nachkomma = 0, vorne = '', hinten = '' } = $props();

	// 95,9 auf Deutsch und Französisch, 95.9 auf Englisch
	const text = $derived(zahl(wert, nachkomma));
	// fertig = richtige Zahl, null = alles auf 0 (ohne Übergang), rollen = mit Übergang zur Zahl
	let phase = $state('fertig');

	function beobachten(el) {
		// Nach einem Sprachwechsel rollt nichts noch einmal: Die Zahl steht schon da.
		if (!einstellungen.bewegungErlaubt || neuAufbau()) return;
		phase = 'null';
		const b = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				phase = 'rollen';
				b.disconnect();
			},
			{ threshold: 0.4 }
		);
		b.observe(el);
		return () => b.disconnect();
	}
</script>

<span {@attach beobachten}>
	<span class="werk {phase}" aria-hidden="true">
		{vorne}{#each [...text] as zeichen, i (i)}{#if /\d/.test(zeichen)}<span
					class="spalte"
					style:--ziel={10 + Number(zeichen)}
					style:--i={i}
				>
					<span class="band">
						{#each { length: 20 }, k (k)}<span>{k % 10}</span>{/each}
					</span>
				</span>{:else}<span>{zeichen}</span>{/if}{/each}{hinten}
	</span>
	<span class="sr-only">{vorne}{text}{hinten}</span>
</span>

<style>
	.werk {
		display: inline-flex;
		align-items: flex-start;
		flex-wrap: wrap;
		line-height: 1.08em;
		white-space: nowrap;
	}
	.spalte {
		display: inline-block;
		height: 1.08em;
		overflow: hidden;
	}
	.band {
		display: flex;
		flex-direction: column;
		transform: translateY(calc(var(--ziel) * -1.08em));
	}
	.band span {
		height: 1.08em;
		line-height: 1.08em;
	}
	.null .band {
		transform: translateY(0);
		transition: none;
	}
	.rollen .band {
		transition: transform 1.9s cubic-bezier(0.2, 0.85, 0.2, 1.04) calc(var(--i) * 110ms + 100ms);
	}
</style>
