<!-- Glossar: schwere Wörter einfach erklärt. Eine echte Beschreibungsliste <dl>. -->
<script>
	import { enthuellen, gestaffelt } from '#lib/zugang/bewegung.js';
	import { t } from '#lib/i18n';
	import Titel from './Titel.svelte';
</script>

<section id="glossar" class="feld-papier" aria-labelledby="glossar-titel">
	<div class="mx-auto max-w-[96rem] px-5 pb-24 sm:px-8 lg:pb-32">
		<div class="border-t border-rand-stark pt-16">
			<h2 id="glossar-titel" class="abschnitt-titel" {@attach enthuellen}>
				<Titel text={t('glossar.titel')} />
			</h2>
			<p class="vorspann">{t('glossar.vorspann')}</p>
		</div>
		<dl class="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2" {@attach gestaffelt}>
			{#each t('glossar.begriffe') as [begriff, erklaerung] (begriff)}
				<div class="begriff">
					<dt class="plakat text-2xl sm:text-3xl">{begriff}</dt>
					<dd class="mt-2 text-lg text-text-leise">{erklaerung}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<style>
	.begriff {
		padding: 1.4rem 0;
		border-bottom: 2px solid var(--color-rand);
	}
</style>
