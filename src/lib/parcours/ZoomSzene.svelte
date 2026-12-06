<!--
  Parcours, Aufgabe 5: Zoom 400 %. Lege ein Ticket in den Warenkorb.
  So sieht eine Seite aus, wenn man sie stark vergrößert (Strg und Plus). Vergrößert wird nur der
  kleine Shop im Fenster, mit CSS zoom: Das verändert das Layout wie ein echter Browser-Zoom.
  Mit Barrieren: Die Seite hat eine feste Breite. Vergrößert passt sie nicht mehr ins Fenster.
  Man muss seitwärts scrollen, ein klebender Werbe-Balken verdeckt ein Drittel,
  und die Taste steht ganz rechts unten.
  Ohne (WCAG 1.4.10 Umbruch, 2.4.11 Fokus nicht verdeckt): Alles ordnet sich in eine Spalte,
  nichts klebt, die Taste kommt direkt nach dem Preis.
  Der Bereich scrollt und ist darum selbst fokussierbar (Pfeiltasten scrollen, WCAG 2.1.1).
-->
<script>
	import { t } from '#lib/i18n';

	let { frei, onfertig } = $props();
	const id = $props.id();
	let anzahl = $state('1');
	let fertig = $state(false);

	function kaufen() {
		if (fertig) return;
		fertig = true;
		onfertig();
	}
</script>

<div class="szene" class:frei>
	<p class="lupe">
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<circle cx="10.5" cy="10.5" r="6.5" />
			<path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" />
		</svg>
		{t('parcours.szenen.zoom.zoom')}
	</p>
	<!-- Ein Scroll-Bereich muss mit der Tastatur erreichbar sein (tabindex 0, Rolle und Name) -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="sicht" tabindex="0" role="region" aria-label={t('parcours.szenen.zoom.bereich')}>
		<div class="shop">
			<div class="kopf">
				<span class="logo">{t('parcours.szenen.zoom.logo')}</span>
				<span class="werbung">{t('parcours.szenen.zoom.werbung')}</span>
			</div>
			<div class="inhalt">
				<div class="bild" aria-hidden="true">
					<svg viewBox="0 0 120 80">
						<rect width="120" height="80" fill="#1c1917" />
						<path d="M0 62 30 40l22 14 28-26 40 30v22H0Z" fill="#44403c" />
						<circle cx="88" cy="20" r="9" fill="#f2c14e" />
					</svg>
				</div>
				<div class="text">
					<h4 class="titel">{t('parcours.szenen.zoom.titel')}</h4>
					<p>{t('parcours.szenen.zoom.text')}</p>
				</div>
				<div class="kauf">
					<p class="preis">{t('parcours.szenen.zoom.preis')}</p>
					<label class="anzahl" for="{id}-anzahl">{t('parcours.szenen.zoom.anzahl')}</label>
					<select id="{id}-anzahl" bind:value={anzahl} disabled={fertig}>
						{#each ['1', '2', '3', '4'] as n (n)}<option value={n}>{n}</option>{/each}
					</select>
					<button type="button" class="los" onclick={kaufen} disabled={fertig}>
						{t('parcours.szenen.zoom.kaufen')}
					</button>
				</div>
			</div>
		</div>
	</div>
	{#if fertig}
		<p class="ok">
			{anzahl === '1' ? t('parcours.szenen.zoom.ok1') : t('parcours.szenen.zoom.ok', { n: anzahl })}
		</p>
	{/if}
</div>

<style>
	.szene {
		container-type: inline-size;
	}
	.lupe {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-bottom: 0.6rem;
		padding: 0.2rem 0.6rem;
		border: 2px solid #0c0a09;
		font-weight: 800;
		font-variant-numeric: lining-nums;
	}
	.lupe svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
	}
	/* Das Sichtfenster: so groß wie ein Bildschirm-Ausschnitt. Alles darüber hinaus muss man scrollen. */
	.sicht {
		height: 17rem;
		overflow: auto;
		border: 2px solid #78716c;
		background: #ffffff;
		overscroll-behavior: contain;
	}
	.sicht:focus-visible {
		outline-offset: -4px;
	}
	/*
	  Der Shop, vergrößert. CSS zoom vergrößert wie der Browser: Das Layout wird neu gerechnet.
	  In schmalen Fenstern (Handy) etwas weniger, sonst wäre ein einziges Wort breiter als das Fenster.
	*/
	.shop {
		zoom: 2.4;
		color: #0c0a09;
		font-size: 0.8rem;
		line-height: 1.35;
	}
	@container (max-width: 30rem) {
		.shop {
			zoom: 1.6;
		}
	}

	/* ----- Mit Barrieren: feste Breite, klebender Balken, Taste ganz rechts ----- */
	.szene:not(.frei) .shop {
		width: 50rem;
	}
	.szene:not(.frei) .kopf {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: center;
		gap: 1.5rem;
		height: 4.2rem;
		padding: 0 0.8rem;
		background: #b91c1c;
		color: #ffffff;
	}
	.szene:not(.frei) .inhalt {
		display: grid;
		grid-template-columns: 12rem 22rem 14rem;
		gap: 1rem;
		padding: 1rem 0.8rem 6rem;
	}
	.szene:not(.frei) .kauf {
		align-self: end;
		margin-top: 9rem;
	}

	/* ----- Ohne Barrieren: eine Spalte, die mitwächst. Nichts klebt. ----- */
	.frei .kopf {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 0.8rem;
		padding: 0.4rem 0.6rem;
		border-bottom: 1px solid #d6d3d1;
	}
	.frei .werbung {
		font-weight: 700;
	}
	.frei .inhalt {
		display: grid;
		gap: 0.6rem;
		padding: 0.6rem;
	}
	.frei .bild {
		max-width: 8rem;
	}

	.logo {
		font-weight: 800;
	}
	.bild svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.titel {
		font-size: 1.1rem;
		font-weight: 800;
		line-height: 1.15;
	}
	.preis {
		font-size: 1.1rem;
		font-weight: 800;
	}
	.kauf {
		display: grid;
		justify-items: start;
		gap: 0.3rem;
	}
	.anzahl {
		font-weight: 700;
	}
	select {
		min-height: 1.6rem;
		padding: 0 0.3rem;
		border: 1px solid #57534e;
		background: #ffffff;
		color: #0c0a09;
	}
	.los {
		min-height: 1.8rem;
		padding: 0 0.7rem;
		background: #1c1917;
		color: #fafaf9;
		font-weight: 800;
	}
	.los:disabled,
	select:disabled {
		opacity: 0.6;
	}
	.ok {
		margin-top: 0.6rem;
		font-weight: 800;
		color: #14532d;
	}
</style>
