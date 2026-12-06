<!--
  Parcours, Aufgabe 4: ein Passwort anlegen, das die Seite annimmt.
  Regeln: mindestens 10 Zeichen, eine Zahl, ein Großbuchstabe, keine Leerzeichen.
  Mit Barrieren: Die Regeln stehen nirgends. Der Fehler ist ein Code ("0x3F"), oben statt beim Feld,
  und das Feld wird geleert. Erst nach drei Versuchen gibt es einen kleinen Hinweis ganz unten.
  Ohne: Label, die Regeln vorher, eine Liste, die beim Tippen mitprüft, ein Fehler, der genau sagt,
  was fehlt, das Passwort bleibt stehen und lässt sich zeigen.
-->
<script>
	import { tick } from 'svelte';
	import { t } from '#lib/i18n';

	let { frei, onfehler, onfertig } = $props();
	const id = $props.id();
	let wert = $state('');
	let zeigen = $state(false);
	let fehler = $state('');
	let versuche = $state(0);
	let fertig = $state(false);
	let feld;

	const PRUEFUNGEN = [
		(w) => w.length >= 10,
		(w) => /\d/.test(w),
		(w) => /\p{Lu}/u.test(w),
		(w) => w.length > 0 && !/\s/.test(w)
	];
	const erfuellt = $derived(PRUEFUNGEN.map((p) => p(wert)));
	const regeln = $derived(t('parcours.szenen.formular.regeln'));

	async function senden(e) {
		e.preventDefault();
		if (erfuellt.every(Boolean)) {
			fertig = true;
			fehler = '';
			onfertig();
			return;
		}
		onfehler();
		versuche++;
		if (frei) {
			const fehlt = regeln.filter((_, i) => !erfuellt[i]);
			fehler = t('parcours.szenen.formular.fehlt', { liste: fehlt.join(', ') });
			await tick();
			feld?.focus();
		} else {
			fehler = t('parcours.szenen.formular.vageFehler');
			wert = '';
		}
	}
</script>

<div class="szene" class:frei>
	{#if fehler && !frei}
		<p class="fehler-oben">{fehler}</p>
	{/if}
	<form class="grid gap-2" onsubmit={senden} novalidate>
		{#if frei}
			<label for="{id}-pw" class="font-bold">{t('parcours.szenen.formular.label')}</label>
			<p id="{id}-hilfe" class="text-sm">{t('parcours.szenen.formular.regelnTitel')}</p>
			<ul id="{id}-regeln" class="regeln">
				{#each regeln as regel, i (i)}
					<li class:ok={erfuellt[i]}>
						<span class="zeichen" aria-hidden="true">{erfuellt[i] ? '✓' : '○'}</span>
						{regel}
						<span class="sr-only">
							({erfuellt[i]
								? t('parcours.szenen.formular.erfuellt')
								: t('parcours.szenen.formular.offen')})
						</span>
					</li>
				{/each}
			</ul>
		{/if}
		<div class="flex flex-wrap gap-2">
			<input
				bind:this={feld}
				id="{id}-pw"
				class="feld"
				type={zeigen ? 'text' : 'password'}
				bind:value={wert}
				autocomplete="new-password"
				placeholder={frei ? undefined : t('parcours.szenen.formular.platzhalter')}
				aria-label={frei ? undefined : t('parcours.szenen.formular.label')}
				aria-describedby={frei
					? `${id}-hilfe ${id}-regeln${fehler ? ` ${id}-fehler` : ''}`
					: undefined}
				aria-invalid={frei && fehler ? 'true' : undefined}
				disabled={fertig}
			/>
			{#if frei}
				<button
					type="button"
					class="zeigen"
					aria-pressed={zeigen}
					onclick={() => (zeigen = !zeigen)}
					disabled={fertig}
				>
					{zeigen ? t('parcours.szenen.formular.verbergen') : t('parcours.szenen.formular.zeigen')}
				</button>
			{/if}
		</div>
		{#if fehler && frei}
			<p id="{id}-fehler" class="fehler" role="alert">{fehler}</p>
		{/if}
		<button type="submit" class="los" disabled={fertig}>
			{t('parcours.szenen.formular.weiter')}
		</button>
		{#if fertig}
			<p class="ok">{t('parcours.szenen.formular.ok')}</p>
		{/if}
	</form>
	{#if !frei && versuche >= 3}
		<p class="kleingedruckt">{t('parcours.szenen.formular.regelHinweis')}</p>
	{/if}
</div>

<style>
	.fehler-oben {
		margin-bottom: 0.6rem;
		font-size: 0.8rem;
		color: #b91c1c;
	}
	.regeln {
		display: grid;
		gap: 0.15rem;
		font-size: 0.95rem;
	}
	.regeln li {
		display: flex;
		gap: 0.45rem;
		color: #44403c;
	}
	.regeln li.ok {
		color: #14532d;
		font-weight: 700;
	}
	.zeichen {
		width: 1.1rem;
		font-weight: 800;
	}
	.feld {
		flex: 1 1 11rem;
		min-width: 0;
		min-height: 2.9rem;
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
	.zeigen {
		min-height: 2.9rem;
		padding: 0 0.9rem;
		border: 2px solid #57534e;
		background: #ffffff;
		color: #0c0a09;
		font-weight: 700;
	}
	.zeigen[aria-pressed='true'] {
		background: #f1efec;
	}
	.los {
		justify-self: start;
		min-height: 2.9rem;
		padding: 0 1.2rem;
		background: #1c1917;
		color: #fafaf9;
		font-weight: 800;
	}
	.los:disabled,
	.zeigen:disabled {
		opacity: 0.6;
	}
	.szene:not(.frei) .los {
		min-height: 2rem;
		font-size: 0.85rem;
		font-weight: 400;
	}
	.fehler {
		font-weight: 700;
		color: #991b1b;
	}
	.ok {
		font-weight: 800;
		color: #14532d;
	}
	.kleingedruckt {
		margin-top: 1.4rem;
		font-size: 0.7rem;
		color: #57534e;
	}
</style>
