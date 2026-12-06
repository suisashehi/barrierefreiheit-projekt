<!--
  Vorher/Nachher-Schieberegler.
  Der Regler ist ein ganz normales <input type="range">. Darum geht er von selbst mit
  Maus, Finger, Tastatur (Pfeiltasten) und Screenreader. Wir machen ihn nur unsichtbar
  und legen ihn über das Bild.
-->
<script>
	import { onMount } from 'svelte';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';

	// texte: Beschriftungen in der Sprache der Seite (legende, vorher, nachher, regler, wert)
	let {
		vergleiche,
		texte = {
			legende: 'Was willst du vergleichen?',
			vorher: 'Vorher',
			nachher: 'Nachher',
			regler: 'Vorher und Nachher vergleichen',
			wert: '{n} Prozent Vorher sichtbar'
		}
	} = $props();

	let auswahl = $state(null); // null = der erste Vergleich
	let pos = $state(50);
	let flaeche;

	const aktuell = $derived(vergleiche.find((v) => v.id === auswahl) ?? vergleiche[0]);

	// Beim ersten Sehen wackelt der Regler einmal kurz (unter 2 Sekunden), damit man ihn bemerkt.
	onMount(() => {
		if (!einstellungen.bewegungErlaubt) return;
		const beobachter = new IntersectionObserver(
			([eintrag]) => {
				if (!eintrag.isIntersecting) return;
				beobachter.disconnect();
				const start = performance.now();
				const dauer = 1600;
				const schritt = (jetzt) => {
					const t = Math.min((jetzt - start) / dauer, 1);
					pos = Math.round(50 + Math.sin(t * Math.PI * 2) * 22 * (1 - t));
					if (t < 1) requestAnimationFrame(schritt);
				};
				requestAnimationFrame(schritt);
			},
			{ threshold: 0.6 }
		);
		beobachter.observe(flaeche);
		return () => beobachter.disconnect();
	});
</script>

<fieldset class="flex flex-wrap gap-2">
	<legend class="sr-only">{texte.legende}</legend>
	{#each vergleiche as v (v.id)}
		<label class="pille" class:aktiv={aktuell.id === v.id}>
			<input
				type="radio"
				name="vergleich"
				value={v.id}
				checked={aktuell.id === v.id}
				onchange={() => (auswahl = v.id)}
				class="sr-only"
			/>
			{v.titel}
		</label>
	{/each}
</fieldset>

<div bind:this={flaeche} class="flaeche mt-6" style:--pos="{pos}%">
	<img src={aktuell.nachher} alt={aktuell.altNachher} class="bild" width="1440" height="900" />
	<div class="vorher-ebene">
		<img src={aktuell.vorher} alt={aktuell.altVorher} class="bild" width="1440" height="900" />
	</div>

	<span class="marke links" aria-hidden="true">{texte.vorher}</span>
	<span class="marke rechts" aria-hidden="true">{texte.nachher}</span>

	<div class="trenner" aria-hidden="true">
		<span class="griff">
			<svg viewBox="0 0 24 24" class="size-6"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
		</span>
	</div>

	<label for="regler" class="sr-only">{texte.regler}</label>
	<input
		id="regler"
		type="range"
		min="0"
		max="100"
		bind:value={pos}
		class="regler"
		aria-valuetext={texte.wert.replace('{n}', pos)}
	/>
</div>

<p class="mt-5 max-w-[65ch] text-lg">{aktuell.text}</p>

<style>
	.pille {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0.5rem 1.2rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-rand);
		font-weight: 700;
		cursor: pointer;
	}
	.pille:hover {
		border-color: var(--color-text);
	}
	.pille.aktiv {
		background: var(--color-text);
		border-color: var(--color-text);
		color: var(--color-grund);
	}
	/* Das Radio ist versteckt, also zeigen wir den Fokus am Label. */
	.pille:has(:focus-visible) {
		outline: 4px solid var(--color-fokus);
		outline-offset: 3px;
		box-shadow: 0 0 0 3px var(--color-text);
	}

	.flaeche {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		border-radius: var(--radius-l);
		background: var(--color-kino-1);
		box-shadow:
			0 0 0 1px var(--color-rand),
			0 40px 80px -30px rgb(17 20 43 / 0.45);
	}
	.bild {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}
	.vorher-ebene {
		position: absolute;
		inset: 0;
		clip-path: inset(0 calc(100% - var(--pos)) 0 0);
	}

	.marke {
		position: absolute;
		top: 1rem;
		padding: 0.3rem 0.9rem;
		border-radius: var(--radius-pille);
		font-weight: 700;
		font-size: 0.95rem;
		pointer-events: none;
	}
	.links {
		left: 1rem;
		background: var(--color-samt);
		color: #fff;
	}
	.rechts {
		right: 1rem;
		background: var(--color-mint);
		color: #11142b;
	}

	.trenner {
		position: absolute;
		top: 0;
		bottom: 0;
		left: var(--pos);
		width: 3px;
		transform: translateX(-50%);
		background: var(--color-licht);
		box-shadow: 0 0 20px rgb(0 0 0 / 0.6);
		pointer-events: none;
	}
	.griff {
		position: absolute;
		top: 50%;
		left: 50%;
		display: grid;
		place-items: center;
		width: 3.4rem;
		height: 3.4rem;
		border-radius: 50%;
		transform: translate(-50%, -50%);
		background: var(--color-licht);
		color: #11142b;
		box-shadow: 0 10px 30px rgb(0 0 0 / 0.5);
	}
	.griff svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.flaeche:has(.regler:focus-visible) .griff {
		outline: 4px solid var(--color-signal);
		outline-offset: 3px;
		box-shadow: 0 0 0 3px #0c0a09;
	}
	/* Windows-Kontrastdesign: Die gewählte Pille braucht mehr als eine Hintergrundfarbe */
	@media (forced-colors: active) {
		.pille.aktiv {
			forced-color-adjust: none;
			background: Highlight;
			border-color: Highlight;
			color: HighlightText;
		}
	}

	/* Der echte Regler liegt unsichtbar über allem und nimmt Maus, Finger und Tastatur an. */
	.regler {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: ew-resize;
	}
</style>
