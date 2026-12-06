<!--
  Sprachwahl: drei echte Links (/, /en, /fr). Darum geht sie auch ohne JavaScript.
  - Jeder Link hat lang="..." und hreflang. Der Screenreader spricht "English" englisch aus.
  - Sichtbar steht "EN", der Name ist "EN English": Das Sichtbare steckt im Namen (WCAG 2.5.3).
  - aria-current markiert die aktuelle Sprache.
  - data-sveltekit-reset="false": Beim Wechsel bleibt man an derselben Stelle der Seite.
    (SvelteKit 3: ersetzt das alte data-sveltekit-noscroll. Das wirkt nicht mehr, die Seite sprang nach oben.)
  - Die Klasse sprachwechsel auf <html>: Beim Neuaufbau blendet nichts ein zweites Mal ein (bewegung.js).
-->
<script>
	import { t, sprache, SPRACHEN, startseite } from '#lib/i18n';

	// Nach dem Wechsel soll der Fokus wieder auf der Sprachwahl landen (siehe Kopf.svelte)
	function merken() {
		document.documentElement.classList.add('sprachwechsel');
		try {
			sessionStorage.setItem('sprachwechsel', '1');
		} catch {
			// ohne sessionStorage landet der Fokus am Seitenanfang, auch gut
		}
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- startseite() benutzt resolve() -->
<nav aria-label={t('kopf.sprache')} class="sprachwahl">
	<ul>
		{#each SPRACHEN as s (s.code)}
			<li>
				<a
					href={startseite(s.code)}
					hreflang={s.code}
					lang={s.code}
					aria-current={s.code === sprache() ? 'true' : undefined}
					data-sveltekit-reset="false"
					onclick={merken}
				>
					<span aria-hidden="true">{s.kurz}</span>
					<span class="sr-only">{s.kurz} {s.name}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
	ul {
		display: flex;
		gap: 0.15rem;
		padding: 0.2rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
	}
	a {
		display: grid;
		place-items: center;
		min-width: 2.2rem;
		min-height: 2.2rem;
		padding: 0 0.4rem;
		border-radius: var(--radius-pille);
		font-size: 0.85rem;
		font-weight: 800;
		letter-spacing: 0.04em;
		transition:
			background-color 0.2s,
			color 0.2s;
	}
	a:hover {
		background: var(--color-akzent-zart);
	}
	/* Aktuelle Sprache: gefüllt (nicht nur Farbe: auch Form, die Pille ist voll) */
	a[aria-current='true'] {
		background: var(--color-text);
		color: var(--color-grund);
	}
	@media (forced-colors: active) {
		a[aria-current='true'] {
			forced-color-adjust: none;
			background: Highlight;
			color: HighlightText;
		}
	}
</style>
