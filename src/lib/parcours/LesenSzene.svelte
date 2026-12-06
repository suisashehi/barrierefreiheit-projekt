<!--
  Parcours, Aufgabe 2: eine Antwort in einem Text finden.
  Mit Barrieren: eine Textwand. Klein, eng, Blocksatz, ohne Absätze, die Antwort mitten drin.
  Ohne: Überschrift, kurze Sätze, die wichtige Zahl fett, die anderen Fristen getrennt.
  Der Inhalt ist in beiden Fällen gleich. Nur die Form ändert sich.
-->
<script>
	import { t } from '#lib/i18n';

	let { frei, onfehler, onfertig } = $props();
	const id = $props.id();
	const RICHTIG = 1;
	let gewaehlt = $state(-1);
	let meldung = $state('');
	let fertig = $state(false);

	function waehlen(i) {
		if (fertig) return;
		gewaehlt = i;
		if (i === RICHTIG) {
			fertig = true;
			meldung = '';
			onfertig();
			return;
		}
		onfehler();
		meldung = frei ? t('parcours.szenen.lesen.falsch') : t('parcours.szenen.lesen.vageFalsch');
	}
</script>

<div class="szene" class:frei>
	{#if frei}
		<h4 class="titel">{t('parcours.szenen.lesen.titel')}</h4>
		<ul class="liste">
			<!-- Jeder Satz ist [vorher, fett, nachher]: so bleibt die wichtige Zahl fett, ohne HTML im Wörterbuch -->
			{#each t('parcours.szenen.lesen.saetze') as satz, i (i)}
				<li>
					{#each satz as teil, j (j)}{#if j === 1}<strong>{teil}</strong>{:else}{teil}{/if}{/each}
				</li>
			{/each}
		</ul>
		<h5 class="untertitel">{t('parcours.szenen.lesen.weitereTitel')}</h5>
		<ul class="liste klein">
			{#each t('parcours.szenen.lesen.weitere') as satz, i (i)}
				<li>{satz}</li>
			{/each}
		</ul>
	{:else}
		<p class="wand">{t('parcours.szenen.lesen.wand')}</p>
	{/if}

	<fieldset class="mt-4">
		<legend class="frage">{t('parcours.szenen.lesen.frage')}</legend>
		<div class="mt-2 flex flex-wrap gap-2">
			{#each t('parcours.szenen.lesen.optionen') as option, i (i)}
				<button
					type="button"
					class="option"
					aria-pressed={gewaehlt === i}
					disabled={fertig}
					onclick={() => waehlen(i)}
				>
					{option}
				</button>
			{/each}
		</div>
	</fieldset>
	{#if meldung}
		<p id="{id}-meldung" class="fehler" role={frei ? 'alert' : undefined}>{meldung}</p>
	{/if}
	{#if fertig}
		<p class="ok">{t('parcours.szenen.lesen.ok')}</p>
	{/if}
</div>

<style>
	/* Mit Barrieren: Textwand. Klein, eng, Blocksatz. */
	.wand {
		font-size: 0.78rem;
		line-height: 1.18;
		text-align: justify;
		hyphens: none;
		letter-spacing: -0.01em;
		color: #44403c;
	}
	.titel {
		font-weight: 800;
		letter-spacing: -0.015em;
		font-size: 1.6rem;
		line-height: 1.1;
	}
	.untertitel {
		margin-top: 0.8rem;
		font-weight: 800;
		font-size: 0.95rem;
	}
	.liste {
		display: grid;
		gap: 0.3rem;
		margin-top: 0.4rem;
		padding-left: 1.2rem;
		list-style: disc;
		font-size: 1.05rem;
		line-height: 1.5;
	}
	.liste.klein {
		font-size: 0.95rem;
		color: #44403c;
	}
	.liste :global(strong) {
		font-weight: 800;
		background: #f6d88a;
		padding: 0 0.2em;
	}
	.frage {
		font-weight: 800;
	}
	.szene:not(.frei) .frage {
		font-weight: 400;
		font-size: 0.85rem;
	}
	.option {
		min-height: 2.75rem;
		padding: 0 1rem;
		border: 2px solid #57534e;
		background: #ffffff;
		color: #0c0a09;
		font-weight: 700;
	}
	.szene:not(.frei) .option {
		min-height: 1.6rem;
		padding: 0 0.5rem;
		border-width: 1px;
		border-color: #d6d3d1;
		font-weight: 400;
		font-size: 0.8rem;
	}
	.option[aria-pressed='true'] {
		background: #1c1917;
		color: #fafaf9;
	}
	.fehler {
		margin-top: 0.5rem;
		color: #991b1b;
		font-weight: 700;
	}
	.szene:not(.frei) .fehler {
		font-weight: 400;
		font-size: 0.85rem;
	}
	.ok {
		margin-top: 0.5rem;
		font-weight: 800;
		color: #14532d;
	}
</style>
