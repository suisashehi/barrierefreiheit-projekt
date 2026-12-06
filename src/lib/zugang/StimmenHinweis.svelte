<!--
  Zeigt, welche Stimme vorliest. Hat das Gerät keine Stimme für die Sprache der Seite,
  sagen wir das ehrlich und erklären, wie man eine bekommt. Sonst klingt der Text falsch.
-->
<script>
	import { onMount } from 'svelte';
	import { kannSprechen, stimmeFuer } from '#lib/labor/sprache.js';
	import { espeakKann, espeakVorladen } from '#lib/labor/espeak.js';
	import { t, sprache } from '#lib/i18n';

	let zustand = $state('pruefe');
	let name = $state('');

	onMount(async () => {
		if (!kannSprechen(sprache())) {
			zustand = 'keine-sprache';
			return;
		}
		const stimme = await stimmeFuer(sprache());
		if (stimme) {
			name = stimme.name;
			zustand = 'da';
		} else {
			// Keine Stimme auf dem Gerät: Albanisch spricht die eingebaute eSpeak-Stimme
			zustand = espeakKann(sprache()) ? 'eingebaut' : 'fehlt';
			// Schon mal laden, wenn der Browser Zeit hat: Dann kommt der erste Satz sofort
			if (zustand === 'eingebaut') (window.requestIdleCallback ?? setTimeout)(espeakVorladen);
		}
	});
</script>

{#if zustand === 'da'}
	<p class="text-sm text-text-leise">{t('stimme.name', { name })}</p>
{:else if zustand === 'eingebaut'}
	<p class="text-sm text-text-leise">{t('stimme.eingebaut')}</p>
{:else if zustand === 'fehlt'}
	<div class="hinweis" role="note">
		<p class="font-bold">{t('stimme.fehltTitel')}</p>
		<p class="mt-1">{t('stimme.fehltText')}</p>
	</div>
{:else if zustand === 'keine-sprache'}
	<p class="text-sm font-bold">{t('stimme.keine')}</p>
{/if}

<style>
	.hinweis {
		padding: 0.9rem 1.1rem;
		border-radius: var(--radius-m);
		border: 2px solid currentColor;
		font-size: 0.95rem;
		line-height: 1.45;
	}
</style>
