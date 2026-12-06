<!--
  Live-Labor: das Kino in zwei Versionen. Hier ist der Beweis, dass die Regeln wirken.
  Die Kino-Seiten selbst sind deutsch. Auf der englischen und französischen Seite steht das als Hinweis,
  und die Links haben hreflang="de".
-->
<script>
	import { resolve } from '$app/paths';
	import { t, sprache } from '#lib/i18n';
	import { enthuellen, kippen } from '#lib/zugang/bewegung.js';
	import Vergleich from '#lib/Vergleich.svelte';
	import Titel from './Titel.svelte';

	const versionen = $derived(t('labor.versionen'));
	// Die Bilder heißen wie die id: /vergleich/sehen-vorher.webp und so weiter
	const vergleiche = $derived(
		t('labor.vergleiche').map((v) => ({
			...v,
			vorher: `/vergleich/${v.id}-vorher.webp`,
			nachher: `/vergleich/${v.id}-nachher.webp`
		}))
	);
</script>

<section id="labor" class="feld-tusche bogen" aria-labelledby="labor-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="labor-titel" class="abschnitt-titel max-w-[16ch]" {@attach enthuellen}>
			<Titel text={t('labor.titel')} />
		</h2>
		<p class="vorspann">{t('labor.vorspann')}</p>
		{#if t('labor.sprachHinweis')}
			<p class="sprachhinweis mt-6">
				<span aria-hidden="true" class="kuerzel">DE</span>
				{t('labor.sprachHinweis')}
			</p>
		{/if}

		<div class="mt-14 grid gap-6 lg:grid-cols-2">
			{#each versionen as v, i (v.pfad)}
				<article class="version feld-papier" aria-labelledby="v-{i}" {@attach kippen}>
					<img src={v.bild} alt={v.alt} width="1440" height="900" class="vorschau" loading="lazy" />
					<div class="p-7 sm:p-9">
						<div class="flex flex-wrap items-center justify-between gap-4">
							<h3 id="v-{i}" class="plakat text-4xl sm:text-5xl">{v.titel}</h3>
							<p class="punkte {v.punkte === 100 ? 'gut' : 'schlecht'}">
								{v.punkte} <span class="font-normal">{t('labor.punkte')}</span>
							</p>
						</div>
						<p class="mt-4 max-w-[50ch] text-lg">{v.text}</p>
						{#if v.warnung}
							<p class="warnung mt-4" id="warnung-{i}">
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M12 3 2 21h20L12 3Z" fill="currentColor" /><path
										d="M12 10v5m0 3v.01"
										style="stroke: var(--color-grund)"
										stroke-width="2.4"
										stroke-linecap="round"
									/>
								</svg>
								<span>{v.warnung}</span>
							</p>
						{/if}
						<a
							href={resolve(v.pfad)}
							hreflang={sprache() === 'de' ? undefined : 'de'}
							class="taste mt-7 {v.punkte === 100 ? 'voll' : ''}"
							aria-describedby={v.warnung ? `warnung-${i}` : undefined}
						>
							{t('labor.oeffnen', { titel: v.titel })}
						</a>
					</div>
				</article>
			{/each}
		</div>

		<div class="karte feld-papier mt-6 p-5 sm:p-9">
			<h3 class="plakat mb-6 text-3xl sm:text-4xl">{t('labor.vergleichTitel')}</h3>
			<Vergleich {vergleiche} texte={t('labor.vergleich')} />
		</div>
	</div>
</section>

<style>
	.sprachhinweis {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		max-width: 60ch;
		font-size: 1.1rem;
	}
	.kuerzel {
		flex-shrink: 0;
		padding: 0.15rem 0.6rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-weight: 700;
		font-size: 0.85rem;
	}
	.version {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-2);
		transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	/* Lichtfleck, der dem Zeiger folgt */
	.version::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			circle at var(--glanz-x, 50%) var(--glanz-y, 50%),
			rgb(255 255 255 / 0.32),
			transparent 45%
		);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.4s;
	}
	:global(.version.gekippt)::after {
		opacity: 1;
	}
	.vorschau {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: top;
		background: #0e1529;
		border-bottom: 1px solid var(--color-rand);
	}
	@media (prefers-reduced-motion: no-preference) {
		.vorschau {
			transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
		}
		.version:hover .vorschau {
			transform: scale(1.04);
		}
	}
	.punkte {
		flex-shrink: 0;
		padding: 0.4rem 1rem;
		border-radius: var(--radius-pille);
		font-weight: 800;
		color: var(--color-grund); /* Weiß, im hohen Kontrast Schwarz */
	}
	.gut {
		background: var(--color-erfolg);
	}
	.schlecht {
		background: var(--color-warnung);
	}
	.warnung {
		display: flex;
		gap: 0.7rem;
		padding: 0.9rem 1.1rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand-stark);
		background: color-mix(in srgb, var(--color-fokus) 18%, var(--color-grund));
		font-weight: 700;
	}
	.warnung svg {
		flex-shrink: 0;
		width: 1.6rem;
		height: 1.6rem;
		color: var(--color-text);
	}
	:global(html[data-kontrast='hoch']) .warnung {
		background: #000000;
		border-color: #ffffff;
	}
</style>
