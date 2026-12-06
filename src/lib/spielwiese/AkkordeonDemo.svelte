<!--
  Spielwiese, Baustein 4: ein Akkordeon mit drei Fragen (Muster "Accordion" vom W3C APG).
  Richtig: <h4><button aria-expanded> ... <svg aria-hidden></button></h4>.
  Jede Regel lässt sich ausschalten: Taste, Zustand, Überschrift, verstecktes Symbol, sichtbarer Fokus.
-->
<script>
	import { t } from '#lib/i18n';

	let { regeln } = $props();
	const id = $props.id();
	const eintraege = $derived(t('spielwiese.akkordeon.eintraege'));
	let offen = $state([false, false, false]);
	const umschalten = (i) => (offen[i] = !offen[i]);
</script>

{#snippet pfeil(i)}
	{#if regeln.symbol}
		<svg
			viewBox="0 0 24 24"
			class="pfeil"
			class:auf={offen[i]}
			aria-hidden="true"
			focusable="false"
		>
			<path d="m6 9 6 6 6-6" />
		</svg>
	{:else}
		<!-- Absichtlich falsch: Das Symbol hat einen Namen und wird mitgelesen -->
		<svg viewBox="0 0 24 24" class="pfeil" class:auf={offen[i]} role="img" focusable="false">
			<title>{t('spielwiese.akkordeon.pfeil')}</title>
			<path d="m6 9 6 6 6-6" />
		</svg>
	{/if}
{/snippet}

{#snippet kopf(i, frage)}
	{#if regeln.taste}
		<button
			type="button"
			class="kopf"
			class:ohne-fokus={!regeln.fokus}
			aria-expanded={regeln.zustand ? offen[i] : undefined}
			onclick={() => umschalten(i)}
			data-ziel={i === 0 ? '' : undefined}
		>
			<span>{frage}</span>
			{@render pfeil(i)}
		</button>
	{:else}
		<!-- Absichtlich falsch: ein div mit Klick -->
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<div class="kopf" onclick={() => umschalten(i)} data-ziel={i === 0 ? '' : undefined}>
			<span>{frage}</span>
			{@render pfeil(i)}
		</div>
	{/if}
{/snippet}

<div class="akk-demo" data-baustein>
	<p class="titel">{t('spielwiese.akkordeon.titel')}</p>
	{#each eintraege as [frage, antwort], i (i)}
		<div class="eintrag">
			{#if regeln.ueberschrift}
				<h4>{@render kopf(i, frage)}</h4>
			{:else}
				{@render kopf(i, frage)}
			{/if}
			{#if offen[i]}
				<p id="{id}-{i}" class="antwort">{antwort}</p>
			{/if}
		</div>
	{/each}
</div>

<style>
	.akk-demo {
		width: min(24rem, 100%);
		padding: 1.2rem 1.2rem 0.6rem;
		border-radius: var(--radius-m);
		background: var(--color-grund);
		color: var(--color-text);
		border: 1px solid var(--color-rand-stark);
		box-shadow: 0 18px 40px -22px rgb(12 10 9 / 0.45);
	}
	.titel {
		font-weight: 800;
		letter-spacing: -0.015em;
		font-size: 1.35rem;
		line-height: 1.1;
		margin-bottom: 0.4rem;
	}
	.eintrag + .eintrag {
		border-top: 1px solid var(--color-rand-stark);
	}
	h4 {
		font: inherit;
	}
	.kopf {
		display: flex;
		width: 100%;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		min-height: 3rem;
		padding: 0.55rem 0.2rem;
		text-align: left;
		font-weight: 800;
		cursor: pointer;
		border-radius: var(--radius-s);
	}
	.pfeil {
		flex-shrink: 0;
		width: 1.3rem;
		height: 1.3rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.pfeil.auf {
		transform: rotate(180deg);
	}
	.antwort {
		padding: 0 0.2rem 0.9rem;
		color: var(--color-text-leise);
	}
	.ohne-fokus:focus-visible {
		outline: none !important;
		box-shadow: none !important;
	}
	@media (prefers-reduced-motion: reduce) {
		.pfeil {
			transition: none;
		}
	}
</style>
