<!--
  Parcours, Aufgabe 6: einen Termin buchen.
  Mit Barrieren: Nach 25 Sekunden ist die "Sitzung abgelaufen" und alles ist wieder leer.
  Die Uhr ist klein, blass und still. Die E-Mail muss man zweimal tippen, nichts füllt sich von selbst.
  Ohne (WCAG 2.2.1 Zeit einstellbar, 3.3.7 Keine doppelte Eingabe, 1.3.5 Zweck der Eingabe):
  kein Zeitlimit, E-Mail nur einmal, autocomplete, und ein Fehler sagt genau, was noch fehlt.
-->
<script>
	import { tick } from 'svelte';
	import { t } from '#lib/i18n';

	let { frei, onfehler, onfertig } = $props();
	const id = $props.id();
	const GRENZE = 25000;

	let name = $state('');
	let mail = $state('');
	let mail2 = $state('');
	let termin = $state('');
	let fehler = $state('');
	let abgelaufen = $state(false);
	let fertig = $state(false);
	let rest = $state(GRENZE);
	let formular;

	// Die Uhr läuft nur mit Barrieren. Läuft sie ab: Fehlversuch, alles leer, neue Runde.
	$effect(() => {
		if (frei || fertig) return;
		let ende = performance.now() + GRENZE;
		const uhr = setInterval(() => {
			rest = Math.max(0, ende - performance.now());
			if (rest > 0) return;
			onfehler();
			name = mail = mail2 = termin = '';
			fehler = '';
			abgelaufen = true;
			ende = performance.now() + GRENZE;
		}, 200);
		return () => clearInterval(uhr);
	});

	const termine = $derived(t('parcours.szenen.zeit.termine'));
	const mailOk = $derived(/^\S+@\S+\.\S+$/.test(mail.trim()));

	async function buchen(e) {
		e.preventDefault();
		abgelaufen = false;
		const fehlt = [];
		const felder = t('parcours.szenen.zeit.felder');
		if (!name.trim()) fehlt.push(felder[0]);
		if (!mailOk) fehlt.push(felder[1]);
		if (!termin) fehlt.push(felder[2]);
		const gleich = frei || mail.trim() === mail2.trim();
		if (!fehlt.length && gleich) {
			fertig = true;
			fehler = '';
			onfertig();
			return;
		}
		onfehler();
		if (!frei) {
			fehler = t('parcours.szenen.zeit.vageFehler');
			return;
		}
		fehler = t('parcours.szenen.zeit.fehlt', { liste: fehlt.join(', ') });
		await tick();
		formular?.querySelector('[aria-invalid="true"]')?.focus();
	}

	const sek = $derived(Math.ceil(rest / 1000));
</script>

<div class="szene" class:frei>
	<div class="kopf">
		<span class="praxis">{t('parcours.szenen.zeit.praxis')}</span>
		{#if frei}
			<span class="ruhe">{t('parcours.szenen.zeit.keinLimit')}</span>
		{:else}
			<!--
			  Mit Barrieren: klein, blass und still. Genau so verpasst man sie.
			  Nur als CSS-Inhalt (data-text): Der blasse Text ist Absicht und keine Lücke der echten Seite.
			-->
			<span
				class="uhr"
				aria-hidden="true"
				data-text={t('parcours.szenen.zeit.sitzung', {
					zeit: `0:${String(sek).padStart(2, '0')}`
				})}
			></span>
		{/if}
	</div>
	{#if abgelaufen && !frei}
		<p class="abgelaufen">{t('parcours.szenen.zeit.abgelaufen')}</p>
	{/if}
	<form class="formular" bind:this={formular} onsubmit={buchen} novalidate>
		<div class="feldgruppe">
			{#if frei}<label for="{id}-name">{t('parcours.szenen.zeit.name')}</label>{/if}
			<input
				id="{id}-name"
				class="feld"
				bind:value={name}
				autocomplete={frei ? 'name' : 'off'}
				placeholder={frei ? undefined : t('parcours.szenen.zeit.name')}
				aria-label={frei ? undefined : t('parcours.szenen.zeit.name')}
				aria-invalid={frei && fehler && !name.trim() ? 'true' : undefined}
				aria-describedby={frei && fehler ? `${id}-fehler` : undefined}
				disabled={fertig}
			/>
		</div>
		<div class="feldgruppe">
			{#if frei}<label for="{id}-mail">{t('parcours.szenen.zeit.email')}</label>{/if}
			<input
				id="{id}-mail"
				class="feld"
				type="email"
				bind:value={mail}
				autocomplete={frei ? 'email' : 'off'}
				placeholder={frei ? undefined : t('parcours.szenen.zeit.email')}
				aria-label={frei ? undefined : t('parcours.szenen.zeit.email')}
				aria-invalid={frei && fehler && !mailOk ? 'true' : undefined}
				aria-describedby={frei && fehler ? `${id}-fehler` : undefined}
				disabled={fertig}
			/>
		</div>
		{#if !frei}
			<div class="feldgruppe">
				<input
					id="{id}-mail2"
					class="feld"
					type="email"
					bind:value={mail2}
					autocomplete="off"
					placeholder={t('parcours.szenen.zeit.email2')}
					aria-label={t('parcours.szenen.zeit.email2')}
					disabled={fertig}
				/>
			</div>
		{/if}
		<fieldset class="termine" disabled={fertig}>
			<legend>{t('parcours.szenen.zeit.termin')}</legend>
			{#each termine as text, i (i)}
				<label class="termin">
					<input type="radio" name="{id}-termin" value={text} bind:group={termin} />
					{text}
				</label>
			{/each}
		</fieldset>
		{#if fehler}
			<p id="{id}-fehler" class="fehler" role={frei ? 'alert' : undefined}>{fehler}</p>
		{/if}
		<button type="submit" class="los" disabled={fertig}>{t('parcours.szenen.zeit.buchen')}</button>
		{#if fertig}
			<p class="ok">{t('parcours.szenen.zeit.ok', { termin })}</p>
		{/if}
	</form>
</div>

<style>
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.3rem 1rem;
		margin-bottom: 0.7rem;
	}
	.praxis {
		font-weight: 800;
	}
	/* Mit Barrieren: die Uhr fast unsichtbar oben rechts */
	.uhr::before {
		content: attr(data-text);
		font-size: 0.7rem;
		color: #c4bfb8;
		font-variant-numeric: tabular-nums;
	}
	.ruhe {
		padding: 0.15rem 0.55rem;
		border: 2px solid #14532d;
		color: #14532d;
		font-weight: 700;
		font-size: 0.95rem;
	}
	.abgelaufen {
		margin-bottom: 0.6rem;
		font-size: 0.85rem;
		color: #b91c1c;
	}
	.formular {
		display: grid;
		gap: 0.55rem;
	}
	.feldgruppe {
		display: grid;
		gap: 0.2rem;
	}
	.feldgruppe label {
		font-weight: 700;
	}
	.feld {
		min-width: 0;
		min-height: 2.6rem;
		padding: 0 0.8rem;
		border: 1px solid #d6d3d1;
		background: #ffffff;
		color: #0c0a09;
		font-size: 1rem;
	}
	.frei .feld {
		border: 2px solid #57534e;
	}
	.feld::placeholder {
		color: #a8a29e;
	}
	.termine {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 1rem;
		padding: 0;
		border: 0;
	}
	.termine legend {
		width: 100%;
		margin-bottom: 0.2rem;
		font-weight: 700;
	}
	.termin {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.2rem;
	}
	.termin input {
		width: 1.15rem;
		height: 1.15rem;
		accent-color: #1c1917;
	}
	.szene:not(.frei) .termin {
		font-size: 0.85rem;
	}
	.los {
		justify-self: start;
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
