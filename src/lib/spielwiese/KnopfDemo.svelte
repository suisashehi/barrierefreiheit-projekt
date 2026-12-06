<!--
  Spielwiese, Baustein 1: eine Taste "Merken" mit Herz (nur ein Symbol, kein sichtbarer Text).
  Jede Regel lässt sich ausschalten. Ohne "Echtes button" ist es ein div mit Klick:
  Mit der Maus geht es, mit Tab und Screenreader nicht. Genau das soll man hier erleben.
-->
<script>
	import { t } from '#lib/i18n';

	let { regeln } = $props();
	let gemerkt = $state(false);
	const umschalten = () => (gemerkt = !gemerkt);
</script>

{#snippet herz()}
	<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<path
			d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"
		/>
	</svg>
{/snippet}

<div class="karte-demo" data-baustein>
	<div class="plakat-bild" aria-hidden="true"></div>
	<div class="unten">
		<div>
			<p class="film">{t('reparatur.mock.film')}</p>
			<p class="zeit">{t('reparatur.mock.zeit')}</p>
		</div>
		{#if regeln.element}
			<button
				type="button"
				class="herz"
				class:an={gemerkt}
				class:klein={!regeln.groesse}
				class:ohne-fokus={!regeln.fokus}
				aria-label={regeln.name ? t('spielwiese.knopf.name') : undefined}
				aria-pressed={regeln.zustand ? gemerkt : undefined}
				onclick={umschalten}
				data-ziel
			>
				{@render herz()}
			</button>
		{:else}
			<!-- Absichtlich falsch: ein div mit Klick. Keine Rolle, kein Fokus, kein Enter. -->
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div
				class="herz"
				class:an={gemerkt}
				class:klein={!regeln.groesse}
				onclick={umschalten}
				data-ziel
			>
				{@render herz()}
			</div>
		{/if}
	</div>
</div>
<!-- Nur für die Augen: Der Screenreader soll den Zustand allein über aria-pressed bekommen (oder eben nicht) -->
<p class="stand" aria-hidden="true">
	{gemerkt ? t('spielwiese.knopf.gemerkt') : t('spielwiese.knopf.nichtGemerkt')}
</p>

<style>
	.karte-demo {
		width: min(19rem, 100%);
		border-radius: var(--radius-m);
		overflow: hidden;
		background: var(--color-grund);
		color: var(--color-text);
		border: 1px solid var(--color-rand-stark);
		box-shadow: 0 18px 40px -22px rgb(12 10 9 / 0.45);
	}
	.plakat-bild {
		height: 7.5rem;
		background:
			radial-gradient(circle at 78% 30%, #f2c14e 0 0.7rem, transparent 0.75rem),
			linear-gradient(160deg, #1c1917, #0c0a09 75%);
	}
	.unten {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		padding: 0.9rem 1rem 1rem 1.1rem;
	}
	.film {
		font-weight: 800;
		line-height: 1.25;
	}
	.zeit {
		font-size: 0.9rem;
		color: var(--color-text-leise);
	}
	.herz {
		display: grid;
		flex-shrink: 0;
		place-items: center;
		width: 2.9rem;
		height: 2.9rem;
		border-radius: 50%;
		border: 2px solid var(--color-text);
		color: var(--color-warnung);
		background: var(--color-grund);
		cursor: pointer;
		transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.herz:active {
		transform: scale(0.9);
	}
	.herz svg {
		width: 1.45rem;
		height: 1.45rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}
	.herz.an svg {
		fill: currentColor;
	}
	/* Regel "Groß genug" aus: nur 18 Pixel (WCAG 2.5.8 will mindestens 24) */
	.herz.klein {
		width: 1.15rem;
		height: 1.15rem;
		border-width: 1px;
	}
	.herz.klein svg {
		width: 0.75rem;
		height: 0.75rem;
	}
	/* Regel "Sichtbarer Fokus" aus: absichtlich kein Rahmen (so sieht man den Fehler) */
	.ohne-fokus:focus-visible {
		outline: none !important;
		box-shadow: none !important;
	}
	.stand {
		margin-top: 0.8rem;
		padding: 0.15rem 0.8rem;
		border-radius: var(--radius-pille);
		background: var(--color-grund);
		border: 1px solid var(--color-rand-stark);
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--color-text-leise);
	}
	@media (prefers-reduced-motion: reduce) {
		.herz {
			transition: none;
		}
	}
</style>
