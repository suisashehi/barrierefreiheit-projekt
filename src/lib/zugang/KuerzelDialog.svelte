<!--
  Übersicht aller Tastenkürzel (öffnet mit ? oder über das Cockpit).
  Natives <dialog> mit showModal(): Fokus bleibt im Dialog, Escape schließt, der Fokus kommt zurück.
  Die Kürzel sind einzelne Tasten. Darum kann man sie hier und im Cockpit ausschalten (WCAG 2.1.4).
-->
<script>
	import { einstellungen } from './einstellungen.svelte.js';
	import { ansagen } from './ansage.svelte.js';
	import Schalter from './Schalter.svelte';

	import { t } from '#lib/i18n';

	// Die Liste kommt aus dem Wörterbuch (de, en, fr). Die Tasten selbst sind überall gleich.
	const KUERZEL = $derived(t('kuerzel.liste'));
	const ALLGEMEIN = $derived(t('kuerzel.allgemein'));

	let fenster;
	export function oeffnen() {
		fenster?.showModal();
	}
</script>

<dialog bind:this={fenster} class="kuerzel feld-papier" aria-labelledby="kuerzel-titel">
	<div class="flex items-start justify-between gap-4">
		<h2 id="kuerzel-titel" class="plakat text-3xl">{t('kuerzel.titel')}</h2>
		<!-- svelte-ignore a11y_autofocus -->
		<button type="button" class="zu" autofocus onclick={() => fenster.close()}>
			<span aria-hidden="true">×</span>
			<span class="sr-only">{t('kuerzel.schliessen')}</span>
		</button>
	</div>

	<div class="mt-4 border border-rand p-1.5">
		<Schalter
			bind:an={einstellungen.kuerzel}
			beschriftung={t('kuerzel.benutzen')[0]}
			beschreibung={t('kuerzel.benutzen')[1]}
			onumschalten={(an) =>
				ansagen(t('kuerzel.ansage', { an: an ? t('kuerzel.an') : t('kuerzel.aus') }))}
		/>
	</div>

	<h3 class="mt-6 text-lg font-extrabold">{t('kuerzel.aufSeite')}</h3>
	<p class="text-sm text-text-leise">{t('kuerzel.feld')}</p>
	<dl class="liste mt-3">
		{#each KUERZEL as [taste, text] (taste)}
			<div>
				<dt><kbd>{taste}</kbd></dt>
				<dd>{text}</dd>
			</div>
		{/each}
	</dl>

	<h3 class="mt-6 text-lg font-extrabold">{t('kuerzel.ueberall')}</h3>
	<dl class="liste mt-3">
		{#each ALLGEMEIN as [taste, text] (taste)}
			<div>
				<dt><kbd>{taste}</kbd></dt>
				<dd>{text}</dd>
			</div>
		{/each}
	</dl>
</dialog>

<style>
	.kuerzel {
		width: min(36rem, calc(100vw - 2rem));
		max-height: calc(100dvh - 2rem);
		margin: auto;
		padding: clamp(1.4rem, 3vw, 2.2rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		box-shadow: 0 40px 100px -30px rgb(12 10 9 / 0.6);
		overflow-y: auto;
		background: var(--color-grund);
		color: var(--color-text);
	}
	.kuerzel::backdrop {
		background: rgb(12 10 9 / 0.5);
	}
	@media (prefers-reduced-motion: no-preference) {
		.kuerzel[open] {
			animation: aufgehen 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes aufgehen {
		from {
			opacity: 0;
			transform: translateY(1rem) scale(0.98);
		}
	}
	.zu {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		border: 1px solid var(--color-text-leise);
		font-size: 1.6rem;
		line-height: 1;
	}
	.liste {
		display: grid;
		gap: 0.1rem;
	}
	.liste div {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr);
		align-items: center;
		gap: 1rem;
		padding: 0.45rem 0;
		border-bottom: 1px solid var(--color-rand);
	}
	kbd {
		display: inline-block;
		min-width: 2.2rem;
		padding: 0.15rem 0.55rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-text-leise);
		border-bottom-width: 3px;
		background: var(--color-flaeche);
		font-family: var(--font-mono);
		font-weight: 700;
		text-align: center;
	}
</style>
