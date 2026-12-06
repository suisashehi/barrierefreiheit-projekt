<!--
  Häufige Fragen als Akkordeon (ARIA-Muster "Accordion"):
  Jede Frage ist eine <h3> mit einem <button aria-expanded>. Die Antwort ist eine role="region".
  Die Taste links führt zum Selbst-Check mit Score (Check.svelte).
-->
<script>
	import { SvelteSet } from 'svelte/reactivity';
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { t } from '#lib/i18n';
	import Titel from './Titel.svelte';

	// [Frage, Antwort] aus dem Wörterbuch
	const fragen = $derived(t('fragen.liste'));

	// SvelteSet ist ein Set, das Svelte beobachtet. Mehrere Antworten dürfen gleichzeitig offen sein.
	const offen = new SvelteSet([0]);
	const umschalten = (i) => (offen.has(i) ? offen.delete(i) : offen.add(i));
</script>

<section id="fragen" class="feld-papier bogen" aria-labelledby="fragen-titel">
	<div
		class="mx-auto grid max-w-[96rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:py-32"
	>
		<div>
			<h2 id="fragen-titel" class="abschnitt-titel max-w-[11ch]" {@attach enthuellen}>
				<Titel text={t('fragen.titel')} />
			</h2>
			<p class="vorspann">{t('fragen.vorspann')}</p>
			<a href="#check" class="taste voll mt-8">{t('fragen.oeffnen')}</a>
		</div>
		<div class="liste">
			{#each fragen as [frage, antwort], i (i)}
				<div class="eintrag">
					<h3>
						<button
							type="button"
							id="frage-{i}"
							class="frage"
							aria-expanded={offen.has(i)}
							aria-controls="antwort-{i}"
							onclick={() => umschalten(i)}
						>
							<span>{frage}</span>
							<span class="zeichen" aria-hidden="true"></span>
						</button>
					</h3>
					<div
						id="antwort-{i}"
						role="region"
						aria-labelledby="frage-{i}"
						hidden={!offen.has(i)}
						class="antwort"
					>
						<p>{antwort}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.liste {
		border-top: 1px solid var(--color-rand-stark);
	}
	.eintrag {
		border-bottom: 1px solid var(--color-rand-stark);
	}
	.frage {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		width: 100%;
		min-height: 4.5rem;
		padding: 1.4rem 0.6rem;
		border-radius: var(--radius-m);
		text-align: left;
		/* Kleine Titel in Plus Jakarta Sans: Syne nur für große Überschriften */
		font-size: clamp(1.15rem, 1.9vw, 1.45rem);
		font-weight: 750;
		letter-spacing: -0.015em;
		line-height: 1.25;
		color: var(--color-text);
	}
	.frage:hover {
		background: var(--color-akzent-zart);
	}
	/* Plus wird zu Minus: Form zeigt den Zustand, nicht nur Farbe */
	.zeichen {
		position: relative;
		flex-shrink: 0;
		width: 1.6rem;
		height: 1.6rem;
	}
	.zeichen::before,
	.zeichen::after {
		content: '';
		position: absolute;
		inset: 50% 0 auto;
		height: 4px;
		margin-top: -2px;
		border-radius: var(--radius-s);
		background: currentColor;
		transition: transform 0.3s;
	}
	.zeichen::after {
		transform: rotate(90deg);
	}
	[aria-expanded='true'] .zeichen::after {
		transform: rotate(0deg);
	}
	.antwort {
		padding: 0 0.6rem 1.6rem;
		max-width: 62ch;
		font-size: 1.2rem;
	}
</style>
