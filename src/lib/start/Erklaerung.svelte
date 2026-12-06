<!--
  Erklärung zur Barrierefreiheit: Aus dem Selbst-Check wird ein Entwurf, den man veröffentlichen kann.
  - Was im Check noch nicht abgehakt ist, steht als "bekannte Lücke" drin (mit WCAG-Nummer).
  - Der Stand (vollständig, teilweise, noch nicht) kommt als Vorschlag aus dem Score. Man kann ihn ändern.
  - Die Vorschau rechnet live mit. Kopieren (Zwischenablage) oder als Textdatei speichern. Nichts geht ins Netz.
  - Felder mit sichtbarem Label, autocomplete und Hinweis. Ansagen über aria-live (ansage.svelte.js).
  - Ein Entwurf, kein Rechtsrat: Das steht gleich unter dem Titel.
-->
<script>
	import { t, sprache } from '#lib/i18n';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';

	let { offene, score } = $props();
	const id = $props.id();

	let name = $state('');
	let url = $state('');
	let email = $state('');
	let wahlStand = $state(null); // null = Vorschlag aus dem Score
	let methode = $state(0);
	let gemacht = $state('');

	const vorschlag = $derived(score === 100 ? 0 : score >= 40 ? 1 : 2);
	const stand = $derived(wahlStand ?? vorschlag);
	const datum = $derived(
		new Intl.DateTimeFormat(sprache(), { day: 'numeric', month: 'long', year: 'numeric' }).format(
			new Date()
		)
	);

	const text = $derived.by(() => {
		const v = t('erklaerung.vorlage');
		const wer = name.trim() || v.standardName;
		const adresse = url.trim();
		const luecken = offene.length
			? [v.lueckenText, ...offene.map(([punkt, wcag]) => `- ${punkt} (WCAG ${wcag})`)].join('\n')
			: v.keineLuecken;
		const mail = email.trim();
		return [
			v.titel,
			'',
			t('erklaerung.vorlage.einleitung', { name: adresse ? `${wer} (${adresse})` : wer }),
			'',
			v.standTitel,
			v.stand[stand],
			'',
			v.lueckenTitel,
			luecken,
			'',
			v.pruefungTitel,
			t('erklaerung.vorlage.pruefung', { methode: t('erklaerung.methoden')[methode], datum }),
			'',
			v.kontaktTitel,
			mail ? t('erklaerung.vorlage.kontakt', { email: mail }) : v.kontaktOhne,
			'',
			v.durchsetzungTitel,
			v.durchsetzung
		].join('\n');
	});

	function melden(schluessel) {
		gemacht = t(schluessel);
		ansagen(gemacht);
	}

	async function kopieren() {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			// Ohne Zwischenablage-Zugriff (zum Beispiel ohne HTTPS): Text markieren und klassisch kopieren
			const feld = document.getElementById(`${id}-text`);
			const bereich = document.createRange();
			bereich.selectNodeContents(feld);
			getSelection().removeAllRanges();
			getSelection().addRange(bereich);
			document.execCommand('copy');
		}
		melden('erklaerung.kopiert');
	}

	function speichern() {
		const datei = new Blob([text], { type: 'text/plain;charset=utf-8' });
		const link = document.createElement('a');
		link.href = URL.createObjectURL(datei);
		link.download = t('erklaerung.datei');
		link.click();
		setTimeout(() => URL.revokeObjectURL(link.href), 1000);
		melden('erklaerung.gespeichert');
	}
</script>

<div class="erklaerung feld-papier mt-8" role="group" aria-labelledby="{id}-titel">
	<div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
		<div class="min-w-0">
			<h3 id="{id}-titel" class="plakat text-[clamp(1.6rem,4vw,2.4rem)]">
				{t('erklaerung.titel')}
			</h3>
			<p class="mt-3 max-w-[52ch] text-lg">{t('erklaerung.text')}</p>
			<p class="hinweis mt-3">{t('erklaerung.hinweis')}</p>

			<div class="mt-6 grid gap-4">
				<div class="feld">
					<label for="{id}-name">{t('erklaerung.name')}</label>
					<input id="{id}-name" bind:value={name} autocomplete="organization" />
				</div>
				<div class="feld">
					<label for="{id}-url">{t('erklaerung.url')}</label>
					<input
						id="{id}-url"
						type="url"
						inputmode="url"
						bind:value={url}
						autocomplete="url"
						aria-describedby="{id}-url-hinweis"
					/>
					<p id="{id}-url-hinweis" class="klein">{t('erklaerung.urlHinweis')}</p>
				</div>
				<div class="feld">
					<label for="{id}-email">{t('erklaerung.email')}</label>
					<input id="{id}-email" type="email" bind:value={email} autocomplete="email" />
				</div>
				<fieldset class="wahl-gruppe">
					<legend>{t('erklaerung.stand')}</legend>
					<p class="klein">{t('erklaerung.standInfo', { n: score })}</p>
					<div class="wahlen">
						{#each t('erklaerung.stati') as wort, i (i)}
							<label class="wahl">
								<input
									type="radio"
									name="{id}-stand"
									value={i}
									checked={stand === i}
									onchange={() => (wahlStand = i)}
								/>
								{wort}
							</label>
						{/each}
					</div>
				</fieldset>
				<fieldset class="wahl-gruppe">
					<legend>{t('erklaerung.methode')}</legend>
					<div class="wahlen">
						{#each t('erklaerung.methoden') as wort, i (i)}
							<label class="wahl">
								<input type="radio" name="{id}-methode" value={i} bind:group={methode} />
								{wort}
							</label>
						{/each}
					</div>
				</fieldset>
			</div>
		</div>

		<div class="min-w-0">
			<h4 id="{id}-vorschau" class="text-xl font-extrabold">{t('erklaerung.vorschau')}</h4>
			<!-- Ein Scroll-Bereich muss mit der Tastatur erreichbar sein (tabindex 0, Rolle und Name) -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre
				id="{id}-text"
				class="vorschau mt-3"
				tabindex="0"
				role="region"
				aria-labelledby="{id}-vorschau">{text}</pre>
			<div class="mt-4 flex flex-wrap gap-3">
				<button type="button" class="taste voll" onclick={kopieren}>
					{t('erklaerung.kopieren')}
				</button>
				<button type="button" class="taste" onclick={speichern}>
					{t('erklaerung.speichern')}
				</button>
			</div>
			{#if gemacht}
				<p class="gemacht mt-3"><span aria-hidden="true">✓</span> {gemacht}</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.erklaerung {
		padding: clamp(1.25rem, 3vw, 2.25rem);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-2);
	}
	.hinweis {
		display: inline-block;
		padding: 0.3rem 0.7rem;
		border-left: 4px solid var(--color-goldtext);
		background: var(--color-flaeche);
		font-weight: 700;
	}
	.feld {
		display: grid;
		gap: 0.3rem;
	}
	.feld label,
	legend {
		font-weight: 800;
	}
	.feld input {
		min-height: 2.9rem;
		padding: 0 0.9rem;
		border: 2px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
	}
	.klein {
		font-size: 0.95rem;
		color: var(--color-text-leise);
	}
	.wahl-gruppe {
		padding: 0;
		border: 0;
	}
	.wahlen {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}
	.wahl {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		padding: 0 0.9rem;
		border: 1px solid var(--color-rand-stark);
		font-weight: 700;
	}
	.wahl:has(input:checked) {
		border-color: var(--color-text);
		background: var(--color-text);
		color: var(--color-grund);
	}
	.wahl input {
		width: 1.1rem;
		height: 1.1rem;
		accent-color: var(--color-goldtext);
	}
	.vorschau {
		max-height: 30rem;
		overflow: auto;
		padding: 1.1rem 1.2rem;
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: 0.9rem;
		line-height: 1.6;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}
	.gemacht {
		font-weight: 800;
		color: var(--color-erfolg);
	}
</style>
