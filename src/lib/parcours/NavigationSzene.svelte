<!--
  Parcours, Aufgabe 3: die Seite "Kontakt" öffnen.
  Mit Barrieren: ein winziges Menü-Zeichen ohne Namen. Das Menü geht nur beim Zeigen mit der Maus auf
  und schließt sich, sobald die Maus kurz daneben ist. "Kontakt" steckt im Untermenü "Mehr".
  Nichts davon geht mit der Tastatur. Genau das ist die Barriere: Dann bleibt nur "Aufgeben".
  Ohne Barrieren: eine sichtbare Navigation mit großen Zielen, Tastatur und aria-current.
-->
<script>
	import { t } from '#lib/i18n';

	let { frei, onfehler, onfertig } = $props();
	const ZIELE = ['shop', 'ueber', 'hilfe', 'kontakt'];
	const namen = $derived(t('parcours.szenen.navigation.links'));
	let seite = $state('start');
	let offen = $state(false);
	let mehrOffen = $state(false);
	let uhr;

	function gehe(ziel) {
		offen = mehrOffen = false;
		if (seite === 'kontakt') return;
		seite = ziel;
		if (ziel === 'kontakt') onfertig();
		else onfehler();
	}
	// Mit Barrieren: Das Menü lebt nur, solange die Maus darauf ist (nach 120 ms ist es weg)
	function rein() {
		clearTimeout(uhr);
		offen = true;
	}
	function raus() {
		clearTimeout(uhr);
		uhr = setTimeout(() => (offen = mehrOffen = false), 120);
	}
	$effect(() => () => clearTimeout(uhr));
</script>

{#snippet punkt(ziel)}
	<!-- Absichtlich falsch: div mit Klick, keine Rolle, kein Fokus -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="punkt" onclick={() => gehe(ziel)}>{namen[ZIELE.indexOf(ziel)]}</div>
{/snippet}

<div class="szene" class:frei>
	<div class="leiste">
		<span class="logo">{t('parcours.szenen.navigation.logo')}</span>
		{#if frei}
			<nav aria-label={t('parcours.szenen.navigation.menue')}>
				<ul class="nav">
					{#each ZIELE as ziel, i (ziel)}
						<li>
							<button
								type="button"
								aria-current={seite === ziel ? 'page' : undefined}
								onclick={() => gehe(ziel)}
							>
								{namen[i]}
							</button>
						</li>
					{/each}
				</ul>
			</nav>
		{:else}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div class="zeichen" onmouseenter={rein} onmouseleave={raus} onclick={() => (offen = !offen)}>
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.2" />
				</svg>
			</div>
			{#if offen}
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div class="aufklapp" onmouseenter={rein} onmouseleave={raus}>
					{@render punkt('shop')}
					{@render punkt('ueber')}
					<!-- svelte-ignore a11y_no_static_element_interactions -->
					<div class="punkt mehr" onmouseenter={() => (mehrOffen = true)}>
						{t('parcours.szenen.navigation.mehr')} ›
						{#if mehrOffen}
							<div class="unter">
								{@render punkt('hilfe')}
								{@render punkt('kontakt')}
							</div>
						{/if}
					</div>
				</div>
			{/if}
		{/if}
	</div>
	<div class="inhalt">
		<p class="text-lg font-bold">{t(`parcours.szenen.navigation.seiten.${seite}`)}</p>
		{#if !frei && seite === 'start'}
			<p class="mt-3 text-sm text-[#44403c]">{t('parcours.szenen.navigation.tastaturHinweis')}</p>
		{/if}
	</div>
</div>

<style>
	.leiste {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		padding-bottom: 0.7rem;
		border-bottom: 1px solid #d6d3d1;
	}
	.logo {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: 1.4rem;
	}
	.nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}
	.nav button {
		min-height: 2.75rem;
		padding: 0 0.9rem;
		border: 2px solid transparent;
		font-weight: 800;
		color: #0c0a09;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.nav button:hover {
		border-color: #57534e;
	}
	.nav button[aria-current='page'] {
		background: #1c1917;
		color: #fafaf9;
		text-decoration: none;
	}
	/* Mit Barrieren: winzig, blass, ohne Namen */
	.zeichen {
		width: 18px;
		height: 18px;
		color: #a8a29e;
		cursor: pointer;
	}
	.aufklapp {
		position: absolute;
		top: calc(100% + 14px);
		right: 0;
		z-index: 3;
		min-width: 7rem;
		padding: 0.2rem 0;
		background: #ffffff;
		border: 1px solid #e7e5e4;
		box-shadow: 0 8px 20px -8px rgb(0 0 0 / 0.3);
	}
	.punkt {
		position: relative;
		padding: 0.15rem 0.6rem;
		font-size: 0.72rem;
		color: #78716c;
		cursor: pointer;
	}
	.punkt:hover {
		background: #f5f5f4;
	}
	.unter {
		position: absolute;
		top: 0;
		right: calc(100% + 6px);
		min-width: 6rem;
		padding: 0.2rem 0;
		background: #ffffff;
		border: 1px solid #e7e5e4;
	}
	.inhalt {
		padding-top: 1rem;
	}
</style>
