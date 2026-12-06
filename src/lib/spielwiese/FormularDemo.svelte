<!--
  Spielwiese, Baustein 2: ein Formular mit einem Feld und einer Fehlermeldung.
  Abschicken mit leerem Feld oder ohne @ zeigt den Fehler. Je nach Regeln:
  mit oder ohne Label, Fehler als Text oder nur als roter Rand, verbunden mit dem Feld oder nicht,
  mit oder ohne Sprung zum Fehler, mit oder ohne autocomplete.
  Es wird nichts verschickt.
-->
<script>
	import { tick } from 'svelte';
	import { t } from '#lib/i18n';

	let { regeln } = $props();
	const id = $props.id();
	let wert = $state('');
	let fehler = $state('');
	let danke = $state(false);
	let feld;

	async function senden(e) {
		e.preventDefault();
		danke = false;
		const eingabe = wert.trim();
		fehler = !eingabe
			? t('spielwiese.formular.fehlerLeer')
			: !eingabe.includes('@')
				? t('spielwiese.formular.fehlerAt')
				: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eingabe)
					? t('spielwiese.formular.fehlerFormat')
					: '';
		if (fehler) {
			if (regeln.ansage) {
				await tick();
				feld?.focus();
			}
			return;
		}
		danke = true;
	}
</script>

<form class="form-demo" novalidate onsubmit={senden} data-baustein>
	<p class="titel">{t('spielwiese.formular.titel')}</p>
	{#if regeln.label}
		<label for="{id}-email" class="label">{t('spielwiese.formular.label')}</label>
	{/if}
	<input
		bind:this={feld}
		bind:value={wert}
		id="{id}-email"
		type="email"
		class="feld"
		class:falsch={fehler}
		placeholder={regeln.label ? undefined : t('spielwiese.formular.platzhalter')}
		autocomplete={regeln.autocomplete ? 'email' : undefined}
		aria-invalid={regeln.verknuepft && fehler ? 'true' : undefined}
		aria-describedby={regeln.verknuepft && regeln.text && fehler ? `${id}-fehler` : undefined}
		oninput={() => (danke = false)}
		data-ziel
	/>
	{#if fehler && regeln.text}
		<p id="{id}-fehler" class="fehler">
			<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<circle cx="12" cy="12" r="10" />
				<path d="M12 7v6m0 3.5v.01" />
			</svg>
			{fehler}
		</p>
	{/if}
	<button type="submit" class="senden">{t('spielwiese.formular.knopf')}</button>
	<!-- Die Erfolgsmeldung: mit der Regel "Fokus springt zum Fehler" auch als Live-Bereich (role="status") -->
	<p class="danke" role={regeln.ansage ? 'status' : undefined}>
		{danke ? t('spielwiese.formular.danke') : ''}
	</p>
</form>

<style>
	.form-demo {
		display: grid;
		gap: 0.55rem;
		width: min(21rem, 100%);
		padding: 1.3rem 1.3rem 0.9rem;
		border-radius: var(--radius-m);
		background: var(--color-grund);
		color: var(--color-text);
		border: 1px solid var(--color-rand-stark);
		box-shadow: 0 18px 40px -22px rgb(12 10 9 / 0.45);
	}
	.titel {
		font-weight: 800;
		letter-spacing: -0.015em;
		font-size: 1.35rem;
		line-height: 1.1;
		margin-bottom: 0.3rem;
	}
	.label {
		font-weight: 700;
	}
	/* min-width: 0, sonst ist ein Eingabefeld nie schmaler als etwa 20 Zeichen (320 Pixel, Zoom) */
	.feld {
		width: 100%;
		min-width: 0;
		min-height: 2.9rem;
		padding: 0 0.9rem;
		border-radius: var(--radius-s);
		border: 2px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		font-size: 1rem;
	}
	.feld::placeholder {
		/* Platzhalter sind oft zu blass. Hier absichtlich typisch hellgrau. */
		color: #8c8ca6;
	}
	.feld.falsch {
		border-color: #d32f2f;
		border-width: 3px;
	}
	.fehler {
		display: flex;
		gap: 0.45rem;
		align-items: flex-start;
		font-weight: 700;
		color: var(--color-warnung);
	}
	.fehler svg {
		flex-shrink: 0;
		width: 1.2rem;
		height: 1.2rem;
		margin-top: 0.15rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
	}
	.senden {
		min-height: 2.9rem;
		margin-top: 0.3rem;
		border-radius: var(--radius-pille);
		background: var(--color-akzent);
		color: var(--color-auf-akzent);
		font-weight: 800;
	}
	.danke {
		min-height: 1.5rem;
		font-weight: 700;
		color: var(--color-erfolg);
	}
</style>
