<!--
  Parcours, Aufgabe 1: einen Gutscheincode abtippen.
  Mit Barrieren: winzig, hauchdünn und blass (etwa 1,6:1). Ohne: groß, kräftig, in Gruppen, 17:1.
  - Der Code mit Barrieren steht nur als CSS-Inhalt (data-text) da: Er ist absichtlich schlecht sichtbar
    und soll axe nicht als Fehler der echten Seite melden. Für Screenreader steht er immer als Text da.
  - Ohne Barrieren sagt die Fehlermeldung genau, welche Stellen falsch sind.
-->
<script>
	import { t } from '#lib/i18n';

	let { frei, onfehler, onfertig } = $props();
	const id = $props.id();
	const ZEICHEN = 'ACDEFHJKLMNPRTUVWXY34679';
	const code = Array.from(
		{ length: 6 },
		() => ZEICHEN[Math.floor(Math.random() * ZEICHEN.length)]
	).join('');
	let eingabe = $state('');
	let fehler = $state('');
	let fertig = $state(false);

	function pruefen(e) {
		e.preventDefault();
		const sauber = eingabe.toUpperCase().replace(/[\s-]/g, '');
		if (sauber === code) {
			fertig = true;
			fehler = '';
			onfertig();
			return;
		}
		onfehler();
		if (!frei) {
			fehler = t('parcours.szenen.kontrast.vageFehler');
			return;
		}
		const falsch = [...code].map((z, i) => (sauber[i] === z ? 0 : i + 1)).filter(Boolean);
		fehler = t('parcours.szenen.kontrast.fehler', { stellen: falsch.join(', ') });
	}
</script>

<div class="szene" class:frei>
	<p class="vorher">{t('parcours.szenen.kontrast.text')}</p>
	<p class="sr-only">{t('parcours.szenen.kontrast.srCode', { code: [...code].join(' ') })}</p>
	{#if frei}
		<p class="code-klar" aria-hidden="true">{code.slice(0, 3)}&nbsp;{code.slice(3)}</p>
	{:else}
		<p class="code-blass" data-text={code} aria-hidden="true"></p>
	{/if}

	<form class="mt-5 grid gap-2" onsubmit={pruefen} novalidate>
		{#if frei}
			<label for="{id}-code" class="font-bold">{t('parcours.szenen.kontrast.label')}</label>
		{/if}
		<div class="flex flex-wrap gap-2">
			<input
				id="{id}-code"
				class="feld"
				bind:value={eingabe}
				autocomplete="off"
				autocapitalize="characters"
				spellcheck="false"
				placeholder={frei ? undefined : t('parcours.szenen.kontrast.platzhalter')}
				aria-label={frei ? undefined : t('parcours.szenen.kontrast.label')}
				aria-invalid={frei && fehler ? 'true' : undefined}
				aria-describedby={frei && fehler ? `${id}-fehler` : undefined}
				disabled={fertig}
			/>
			<button type="submit" class="los" disabled={fertig}>
				{t('parcours.szenen.kontrast.einloesen')}
			</button>
		</div>
		{#if fehler}
			<p id="{id}-fehler" class="fehler" role={frei ? 'alert' : undefined}>{fehler}</p>
		{/if}
		{#if fertig}
			<p class="ok">{t('parcours.szenen.kontrast.ok')}</p>
		{/if}
	</form>
</div>

<style>
	.vorher {
		font-size: 0.95rem;
	}
	/* Mit Barrieren: so sieht es auf vielen Seiten aus. Absichtlich schlecht. */
	.code-blass::before {
		content: attr(data-text);
		display: block;
		margin-top: 0.4rem;
		font-family: var(--font-plakat);
		font-weight: 300;
		font-style: italic;
		font-size: 0.82rem;
		letter-spacing: 0.04em;
		color: #d4d0c9;
	}
	.code-klar {
		margin-top: 0.5rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: clamp(2rem, 4.5vw, 2.8rem);
		letter-spacing: 0.12em;
		line-height: 1.1;
		color: #0c0a09;
	}
	.feld {
		flex: 1 1 10rem;
		min-width: 0;
		min-height: 2.9rem;
		padding: 0 0.8rem;
		border: 1px solid #d6d3d1;
		background: #ffffff;
		color: #0c0a09;
		font-size: 1rem;
		text-transform: uppercase;
	}
	.frei .feld {
		border: 2px solid #57534e;
		font-family: var(--font-mono);
		letter-spacing: 0.1em;
	}
	.feld::placeholder {
		color: #a8a29e;
	}
	.los {
		min-height: 2.9rem;
		padding: 0 1.2rem;
		background: #1c1917;
		color: #fafaf9;
		font-weight: 800;
	}
	.los:disabled {
		opacity: 0.6;
	}
	.fehler {
		font-size: 0.85rem;
		color: #b91c1c;
	}
	.frei .fehler {
		font-size: 1rem;
		font-weight: 700;
		color: #991b1b;
	}
	.ok {
		font-weight: 800;
		color: #14532d;
	}
</style>
