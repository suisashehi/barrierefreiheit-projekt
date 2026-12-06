<!--
  Kontakt: kurze Einladung und eine große Taste. Das Formular selbst ist ein Dialog (AnfrageDialog.svelte),
  damit man es von überall öffnen kann: hier, im Startbereich und im Studio.
-->
<script>
	import { t } from '#lib/i18n';
	import { enthuellen, gestaffelt, magnet } from '#lib/zugang/bewegung.js';
	import Logo from '#lib/zugang/Logo.svelte';
	import Titel from './Titel.svelte';

	let { onanfragen } = $props();
</script>

<section id="kontakt" class="feld-tusche bogen" aria-labelledby="kontakt-titel">
	<div
		class="mx-auto grid max-w-[96rem] items-end gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-32"
	>
		<div>
			<Logo groesse="4.5rem" />
			<h2 id="kontakt-titel" class="abschnitt-titel mt-8 max-w-[12ch]" {@attach enthuellen}>
				<Titel text={t('kontakt.titel')} />
			</h2>
			<p class="vorspann">{t('kontakt.vorspann')}</p>
			<button type="button" class="taste voll gross mt-10" onclick={onanfragen} {@attach magnet}>
				{t('kontakt.anfragen')}
			</button>
			<p class="mt-5 max-w-[50ch] text-text-leise">{t('kontakt.demo')}</p>
		</div>

		<ul class="punkte" {@attach gestaffelt}>
			{#each t('kontakt.punkte') as [titel, text] (titel)}
				<li>
					<span class="haken" aria-hidden="true">
						<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
					</span>
					<span>
						<strong class="block text-xl">{titel}</strong>
						<span class="text-text-leise">{text}</span>
					</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.gross {
		min-height: 4rem;
		padding-inline: 2rem;
		font-size: 1.2rem;
	}
	.punkte {
		display: grid;
		gap: 0.75rem;
	}
	.punkte li {
		display: flex;
		gap: 1rem;
		padding: 1.2rem 1.4rem;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
	}
	.haken {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: var(--radius-pille);
		background: var(--color-akzent);
	}
	.haken svg {
		width: 1.3rem;
		height: 1.3rem;
		fill: none;
		stroke: var(--color-auf-akzent);
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
