<!--
  Spielwiese, Baustein 3: ein Dialog (Modal) zum Bestätigen.
  Er öffnet sich nur auf der Bühne, nicht über der ganzen Seite. So sieht man gut, wohin der Fokus geht.
  Regeln: Rolle und Titel, Fokus springt hinein, Fokus bleibt drin, Escape schließt, Fokus kehrt zurück.
  Mit allen Regeln ist das genau das Verhalten vom nativen <dialog> mit showModal().
-->
<script>
	import { tick } from 'svelte';
	import { t } from '#lib/i18n';

	let { regeln } = $props();
	const id = $props.id();
	let offen = $state(false);
	let meldung = $state('');
	let fokusWeg = $state(false);
	let oeffner;
	let fenster = $state();

	const FOKUSSIERBAR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

	async function oeffnen() {
		offen = true;
		meldung = '';
		fokusWeg = false;
		await tick();
		// Erste Taste ist "Abbrechen": bei einer Frage mit Folgen die sichere Wahl (W3C APG)
		if (regeln.hinein) fenster?.querySelector('button')?.focus();
	}

	async function schliessen(text) {
		const warDrin = fenster?.contains(document.activeElement);
		offen = false;
		meldung = text;
		await tick();
		if (regeln.zurueck) oeffner?.focus();
		else if (warDrin || document.activeElement === document.body) {
			// Der Fokus war im Fenster, das es jetzt nicht mehr gibt: Er fällt an den Anfang der Seite.
			fokusWeg = true;
		}
	}

	function taste(e) {
		if (!offen) return;
		if (e.key === 'Escape' && regeln.escape) {
			e.preventDefault();
			e.stopPropagation();
			schliessen(t('spielwiese.dialog.abgebrochen'));
			return;
		}
		if (e.key === 'Tab' && regeln.falle && fenster?.contains(document.activeElement)) {
			const ziele = [...fenster.querySelectorAll(FOKUSSIERBAR)];
			const erstes = ziele[0];
			const letztes = ziele.at(-1);
			if (e.shiftKey && document.activeElement === erstes) {
				e.preventDefault();
				letztes.focus();
			} else if (!e.shiftKey && document.activeElement === letztes) {
				e.preventDefault();
				erstes.focus();
			}
		}
	}
</script>

<!-- Die Tasten im Baustein bekommen Escape und Tab hier zuerst (Ereignisse steigen nach oben) -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="dialog-demo" onkeydown={taste} data-baustein>
	<button
		bind:this={oeffner}
		type="button"
		class="oeffner"
		onclick={oeffnen}
		data-ziel={offen ? undefined : ''}
	>
		{t('spielwiese.dialog.oeffnen')}
	</button>
	{#if meldung}
		<p class="meldung">{meldung}</p>
	{/if}
	{#if fokusWeg}
		<p class="weg">{t('spielwiese.dialog.fokusWeg')}</p>
	{/if}

	{#if offen}
		<div class="schleier"></div>
		<div
			bind:this={fenster}
			class="fenster"
			role={regeln.rolle ? 'dialog' : undefined}
			aria-modal={regeln.rolle ? 'true' : undefined}
			aria-labelledby={regeln.rolle ? `${id}-titel` : undefined}
			aria-describedby={regeln.rolle ? `${id}-text` : undefined}
			data-ziel
		>
			<p id="{id}-titel" class="titel">{t('spielwiese.dialog.titel')}</p>
			<p id="{id}-text">{t('spielwiese.dialog.text')}</p>
			<div class="tasten">
				<button
					type="button"
					class="nein"
					onclick={() => schliessen(t('spielwiese.dialog.abgebrochen'))}
				>
					{t('spielwiese.dialog.abbrechen')}
				</button>
				<button
					type="button"
					class="ja"
					onclick={() => schliessen(t('spielwiese.dialog.erledigt'))}
				>
					{t('spielwiese.dialog.bestaetigen')}
				</button>
			</div>
		</div>
	{/if}
</div>

<style>
	/* Kein position: relative hier: Schleier und Fenster beziehen sich auf die ganze Bühne */
	.dialog-demo {
		display: grid;
		place-content: center;
		justify-items: center;
		gap: 0.8rem;
		width: 100%;
		min-height: 17rem;
		padding: 1rem;
	}
	.oeffner,
	.nein,
	.ja {
		min-height: 2.9rem;
		padding: 0 1.3rem;
		border-radius: var(--radius-pille);
		font-weight: 800;
	}
	.oeffner {
		border: 2px solid var(--color-text);
		background: var(--color-grund);
		color: var(--color-text);
	}
	.meldung,
	.weg {
		max-width: 30ch;
		text-align: center;
		font-weight: 700;
	}
	.weg {
		display: flex;
		gap: 0.4rem;
		color: var(--color-warnung);
	}
	.schleier {
		position: absolute;
		inset: 0;
		z-index: 1;
		border-radius: var(--radius-m);
		background: rgb(12 10 9 / 0.55);
		backdrop-filter: blur(3px);
	}
	.fenster {
		position: absolute;
		z-index: 2;
		left: 50%;
		top: 50%;
		width: min(21rem, calc(100% - 1.5rem));
		padding: 1.3rem;
		border-radius: var(--radius-m);
		background: var(--color-grund);
		color: var(--color-text);
		border: 1px solid var(--color-rand-stark);
		box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.6);
		transform: translate(-50%, -50%);
	}
	@media (prefers-reduced-motion: no-preference) {
		.fenster {
			animation: auf 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes auf {
		from {
			opacity: 0;
			transform: translate(-50%, -46%) scale(0.97);
		}
	}
	.titel {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: 1.3rem;
		line-height: 1.1;
		margin-bottom: 0.5rem;
	}
	.tasten {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.5rem;
		margin-top: 1.1rem;
	}
	.nein {
		border: 2px solid var(--color-text);
		color: var(--color-text);
	}
	.ja {
		background: var(--color-warnung);
		color: var(--color-grund);
	}
</style>
