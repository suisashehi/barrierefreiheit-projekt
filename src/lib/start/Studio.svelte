<!--
  "Das Studio": wer Punkto ist. Name, Mission, Arbeitsweise, Werte und wer wirklich dahinter steht.
  Ehrlich: Es gibt kein ausgedachtes Team und keine erfundenen Kundenstimmen. Hinter Punkto steht Suisa Shehi.
  Die große Braille-Zelle zeigt das "p" aus dem Logo: Punkt 1, 2, 3 und 4. Sie ist Deko, der Text erklärt alles.
-->
<script>
	import { t } from '#lib/i18n';
	import { projekt } from '#lib/projekt.js';
	import { enthuellen, gestaffelt } from '#lib/zugang/bewegung.js';
	import Titel from './Titel.svelte';

	let { onanfragen } = $props();

	// Punkt 1 bis 6 einer Braille-Zelle: links 1, 2, 3 (oben nach unten), rechts 4, 5, 6
	const PUNKTE = [1, 2, 3, 4, 5, 6];
	const ERHOBEN = [1, 2, 3, 4];
</script>

<section id="studio" class="feld-blau bogen" aria-labelledby="studio-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="studio-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('studio.titel')} />
		</h2>
		<p class="vorspann">{t('studio.vorspann')}</p>

		<div class="bento mt-14" {@attach gestaffelt}>
			<!-- Der Name -->
			<article class="kachel name" aria-labelledby="studio-name">
				<div class="zelle" aria-hidden="true">
					{#each PUNKTE as p (p)}
						<span class="punkt" class:hoch={ERHOBEN.includes(p)} style:--p={p}>
							<span>{p}</span>
						</span>
					{/each}
				</div>
				<div>
					<p class="wortmarke" aria-hidden="true">punkto</p>
					<h3 id="studio-name" class="kachel-titel mt-4">{t('studio.name.titel')}</h3>
					<p class="mt-3 max-w-[42ch] text-lg sm:text-xl">{t('studio.name.text')}</p>
				</div>
			</article>

			<!-- Mission -->
			<article class="kachel mission feld-gelb" aria-labelledby="studio-mission">
				<h3 id="studio-mission" class="kachel-titel">{t('studio.mission.titel')}</h3>
				<p class="plakat mission-text mt-4">{t('studio.mission.text')}</p>
			</article>

			<!-- Arbeitsweise: eine echte Reihenfolge, darum eine nummerierte Liste -->
			<article class="kachel arbeit" aria-labelledby="studio-arbeit">
				<h3 id="studio-arbeit" class="kachel-titel">{t('studio.arbeit.titel')}</h3>
				<ol class="schritte mt-5">
					{#each t('studio.arbeit.schritte') as [name, text], i (name)}
						<li>
							<span class="nr" aria-hidden="true">{i + 1}</span>
							<span>
								<strong class="block text-lg">{name}</strong>
								<span class="text-text-leise">{text}</span>
							</span>
						</li>
					{/each}
				</ol>
			</article>

			<!-- Werte -->
			<article class="kachel werte" aria-labelledby="studio-werte">
				<h3 id="studio-werte" class="kachel-titel">{t('studio.werte.titel')}</h3>
				<ul class="mt-5 grid gap-4">
					{#each t('studio.werte.liste') as [satz, text] (satz)}
						<li>
							<strong class="block text-lg">{satz}</strong>
							<span class="text-text-leise">{text}</span>
						</li>
					{/each}
				</ul>
			</article>

			<!-- Wer dahinter steht: echte Namen, ehrlicher Hinweis -->
			<article class="kachel team feld-tusche" aria-labelledby="studio-team">
				<h3 id="studio-team" class="kachel-titel">{t('studio.team.titel')}</h3>
				<p class="signatur mt-4" lang="en">by {projekt.autor}</p>
				<p class="mt-3 text-lg text-text-leise">{t('studio.team.text', projekt)}</p>
				<button type="button" class="taste voll mt-6" onclick={onanfragen}>
					{t('studio.anfragen')}
				</button>
			</article>
		</div>
	</div>
</section>

<style>
	.bento {
		display: grid;
		gap: 1rem;
	}
	@media (min-width: 768px) {
		.bento {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.name,
		.mission {
			grid-column: span 2;
		}
	}
	@media (min-width: 1100px) {
		.bento {
			grid-template-columns: repeat(6, minmax(0, 1fr));
		}
		.name {
			grid-column: span 4;
		}
		.mission {
			grid-column: span 2;
		}
		.arbeit,
		.werte,
		.team {
			grid-column: span 2;
		}
	}
	.kachel {
		padding: clamp(1.4rem, 3vw, 2.25rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-grund);
		color: var(--color-text);
	}
	.feld-blau .kachel:not(.feld-gelb, .feld-tusche) {
		background: var(--color-flaeche);
	}
	.kachel-titel {
		font-weight: 800;
		font-size: 1.15rem;
	}

	/* Die große Braille-Zelle */
	.name {
		display: grid;
		gap: 2rem;
		align-items: center;
	}
	@media (min-width: 640px) {
		.name {
			grid-template-columns: auto minmax(0, 1fr);
		}
	}
	.zelle {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-template-rows: repeat(3, 1fr);
		grid-auto-flow: column;
		gap: 0.9rem;
		width: max-content;
		padding: 1.1rem;
		border-radius: var(--radius-l);
		outline: 5px solid var(--color-akzent);
		outline-offset: 6px;
		background: var(--color-ultra);
	}
	.punkt {
		display: grid;
		place-items: center;
		width: 3.4rem;
		height: 3.4rem;
		border-radius: var(--radius-pille);
		border: 2px dashed rgb(255 255 255 / 0.45);
		color: rgb(255 255 255 / 0.85);
		font-weight: 800;
		font-size: 0.85rem;
	}
	.punkt.hoch {
		border: none;
		background: #ffffff;
		color: var(--color-tusche);
	}
	@media (prefers-reduced-motion: no-preference) {
		.punkt.hoch {
			/* 2 Durchgänge, zusammen unter 5 Sekunden: Dann braucht es keinen Pause-Knopf (WCAG 2.2.2) */
			animation: tasten 2.4s cubic-bezier(0.4, 0, 0.2, 1) 2;
			animation-delay: calc(var(--p) * 0.18s);
		}
	}
	/* Ein Finger fährt über die Zelle: die erhabenen Punkte heben sich kurz */
	@keyframes tasten {
		0%,
		70%,
		100% {
			transform: scale(1);
		}
		80% {
			transform: scale(1.12);
		}
	}

	.wortmarke {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(3rem, 8vw, 6.5rem);
		line-height: 0.9;
		letter-spacing: -0.04em;
	}
	/* Die Unterschrift: groß, schmal, in Signal-Gelb */
	.signatur {
		font-family: var(--font-plakat);
		font-weight: 800;
		font-size: clamp(2rem, 4vw, 2.8rem);
		line-height: 1;
		color: var(--color-akzent);
	}
	.mission-text {
		font-size: clamp(1.45rem, 2.4vw, 2.1rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.15;
	}

	.schritte {
		display: grid;
		gap: 1rem;
	}
	.schritte li {
		display: flex;
		gap: 0.9rem;
	}
	.nr {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-akzent);
		color: var(--color-akzent);
		font-weight: 700;
	}

	@media (forced-colors: active) {
		.zelle {
			background: Canvas;
			outline-color: CanvasText;
		}
		.punkt.hoch {
			background: CanvasText;
			color: Canvas;
		}
	}
</style>
