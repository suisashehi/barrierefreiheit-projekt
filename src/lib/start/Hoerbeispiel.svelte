<!--
  Hörbeispiel: So klingt ein Screenreader auf unserer Nachher-Seite.
  Für gehörlose Menschen gibt es Untertitel (live) und ein vollständiges Transkript (WCAG 1.2).
  Die Wellen bewegen sich nur, während gesprochen wird, und nur wenn Bewegung erlaubt ist.
-->
<script>
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { sprich, verstummen, kannSprechen } from '#lib/labor/sprache.js';
	import StimmenHinweis from '#lib/zugang/StimmenHinweis.svelte';

	import { t, sprache } from '#lib/i18n';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import Titel from './Titel.svelte';

	// Was der Screenreader sagt, in der Sprache der Seite
	const zeilen = $derived(t('hoeren.zeilen'));

	let laeuft = $state(false);
	let aktuell = $state(-1);
	let verfuegbar = $state(true);

	$effect(() => {
		verfuegbar = kannSprechen(sprache());
		return () => verstummen();
	});

	async function abspielen() {
		if (laeuft) {
			laeuft = false;
			verstummen();
			return;
		}
		laeuft = true;
		for (let i = 0; i < zeilen.length && laeuft; i++) {
			aktuell = i;
			const geklappt = await sprich(zeilen[i], 1.12, sprache(), einstellungen.stimme);
			// Ohne Stimme laufen wenigstens die Untertitel in Lesetempo weiter
			if (!geklappt && laeuft) await new Promise((f) => setTimeout(f, 1800));
		}
		laeuft = false;
	}
</script>

<section id="hoeren" class="feld-gelb bogen" aria-labelledby="hoeren-titel">
	<div
		class="mx-auto grid max-w-[96rem] items-start gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:py-32"
	>
		<div>
			<h2 id="hoeren-titel" class="abschnitt-titel max-w-[12ch]" {@attach enthuellen}>
				<Titel text={t('hoeren.titel')} />
			</h2>
			<p class="vorspann">{t('hoeren.vorspann')}</p>
			<div class="mt-6 max-w-[58ch]"><StimmenHinweis /></div>
		</div>

		<div class="spieler p-6 sm:p-9">
			<div class="flex flex-wrap items-center gap-5">
				<button type="button" class="taste voll" onclick={abspielen} disabled={!verfuegbar}>
					<svg viewBox="0 0 24 24" class="mr-2 size-5" aria-hidden="true">
						{#if laeuft}
							<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
						{:else}
							<path d="M8 5v14l11-7z" fill="currentColor" />
						{/if}
					</svg>
					{laeuft ? t('hoeren.anhalten') : t('hoeren.abspielen')}
				</button>
				<div class="wellen" class:laeuft aria-hidden="true">
					{#each { length: 28 }, i (i)}<span style:--i={i}></span>{/each}
				</div>
			</div>

			<!-- Untertitel: sichtbar für alle, die nichts hören. Für Screenreader aus (die hören ja die Stimme). -->
			<div class="untertitel mt-6" aria-hidden="true">
				{aktuell >= 0 ? zeilen[aktuell] : t('hoeren.leer')}
			</div>

			<details class="mt-6" open>
				<summary class="inline-flex min-h-11 cursor-pointer items-center font-bold">
					{t('hoeren.transkript')}
				</summary>
				<ol class="mt-2 space-y-1.5">
					{#each zeilen as zeile, i (i)}
						<li class="zeile" class:jetzt={laeuft && aktuell === i}>{zeile}</li>
					{/each}
				</ol>
			</details>
		</div>
	</div>
</section>

<style>
	.spieler {
		background: var(--color-flaeche);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-1);
	}
	.wellen {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 5px;
		min-width: 10rem;
		height: 4.5rem;
	}
	/* Die Balken wachsen nur mit transform (scaleY), nicht mit height: Das läuft auf der Grafikkarte */
	.wellen span {
		flex: 1;
		max-width: 8px;
		height: 100%;
		transform: scaleY(0.18);
		border-radius: var(--radius-pille);
		background: var(--color-akzent);
		opacity: 0.45;
	}
	@media (prefers-reduced-motion: no-preference) {
		.laeuft span {
			opacity: 1;
			animation: welle 0.8s ease-in-out calc(var(--i) * -63ms) infinite alternate;
		}
	}
	@keyframes welle {
		to {
			transform: scaleY(1);
		}
	}
	/* Untertitel wie im Kino: gelb auf schwarz */
	.untertitel {
		min-height: 6.5rem;
		padding: 1.2rem 1.4rem;
		border-radius: var(--radius-m);
		background: #000000;
		color: var(--color-signal);
		font-size: clamp(1.25rem, 2.2vw, 1.7rem);
		font-weight: 800;
		line-height: 1.35;
		text-align: center;
	}
	.zeile {
		padding: 0.4rem 0.8rem;
		border-radius: var(--radius-s);
		border-left: 5px solid transparent;
	}
	.jetzt {
		background: var(--color-akzent-zart);
		border-left-color: var(--color-akzent);
		font-weight: 800;
	}
</style>
