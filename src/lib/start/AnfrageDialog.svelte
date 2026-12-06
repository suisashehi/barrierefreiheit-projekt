<!--
  "Projekt anfragen": barrierefreies Formular in einem modalen Dialog (<dialog> mit showModal()).
  - Fokus: springt beim Öffnen ins erste Feld, bleibt im Dialog (Fokus-Falle vom Browser),
    Escape schließt, danach geht der Fokus zurück auf die Taste, die den Dialog geöffnet hat.
  - Echtzeit-Prüfung: Ein Feld wird geprüft, sobald man es verlässt. Danach prüft es bei jeder Eingabe neu,
    so verschwindet ein Fehler sofort, wenn er behoben ist. Wir meckern nicht, bevor jemand fertig ist.
  - Screenreader: aria-invalid, aria-describedby (Hinweis und Fehler), eine Ansage beim Verlassen eines
    falschen Feldes, eine Fehlerliste mit Links beim Absenden (bekommt den Fokus).
  - autocomplete für Name, E-Mail und Firma (WCAG 1.3.5). Pflichtfelder mit Wort, nicht nur mit *.
  Demo: Es wird nichts gesendet. Das steht auch im Dialog.
-->
<script>
	import { tick } from 'svelte';
	import { t } from '#lib/i18n';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';

	const MAX = 600;
	const MIN = 20;
	const FELDER = ['name', 'email', 'art', 'nachricht', 'zustimmung'];
	const ZIEL = {
		name: 'a-name',
		email: 'a-email',
		art: 'a-art-0',
		nachricht: 'a-nachricht',
		zustimmung: 'a-zustimmung'
	};

	const leer = () => ({
		name: '',
		email: '',
		firma: '',
		art: '',
		zeit: '0',
		nachricht: '',
		zustimmung: false
	});

	let fenster;
	let zusammenfassung = $state();
	let dankeTitel = $state();
	let ausloeser = null;

	let daten = $state(leer());
	let beruehrt = $state({});
	let fehler = $state({});
	let liste = $state([]); // Fehler beim letzten Absenden
	let fertig = $state(false);

	const rest = $derived(MAX - daten.nachricht.length);

	export function oeffnen(taste) {
		ausloeser = taste ?? document.activeElement;
		if (fertig) {
			daten = leer();
			beruehrt = {};
			fehler = {};
			liste = [];
			fertig = false;
		}
		fenster.showModal();
	}

	function pruefen(feld) {
		const d = daten;
		switch (feld) {
			case 'name':
				return d.name.trim() ? '' : t('anfrage.nameLeer');
			case 'email':
				if (!d.email.trim()) return t('anfrage.emailLeer');
				return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) ? '' : t('anfrage.emailFalsch');
			case 'art':
				return d.art ? '' : t('anfrage.artLeer');
			case 'nachricht': {
				const laenge = d.nachricht.trim().length;
				if (!laenge) return t('anfrage.nachrichtLeer');
				return laenge < MIN ? t('anfrage.nachrichtKurz', { n: MIN - laenge }) : '';
			}
			case 'zustimmung':
				return d.zustimmung ? '' : t('anfrage.zustimmungLeer');
		}
		return '';
	}

	// Beim Tippen: nur Felder neu prüfen, die schon einmal verlassen wurden
	function eingabe(feld) {
		if (beruehrt[feld]) fehler[feld] = pruefen(feld);
		if (liste.length) liste = FELDER.filter((f) => pruefen(f) && beruehrt[f]);
	}

	// Beim Verlassen: prüfen und einen Fehler einmal ansagen
	function verlassen(feld) {
		beruehrt[feld] = true;
		const vorher = fehler[feld];
		fehler[feld] = pruefen(feld);
		if (fehler[feld] && fehler[feld] !== vorher) ansagen(fehler[feld]);
	}

	function zaehlen() {
		eingabe('nachricht');
		if ([100, 50, 20, 10, 0].includes(rest)) ansagen(t('anfrage.zeichenAnsage', { n: rest }));
	}

	async function absenden(e) {
		e.preventDefault();
		for (const f of FELDER) {
			beruehrt[f] = true;
			fehler[f] = pruefen(f);
		}
		liste = FELDER.filter((f) => fehler[f]);
		if (liste.length) {
			ansagen(t('anfrage.ansageFehler', { n: liste.length }), true);
			await tick();
			zusammenfassung?.focus();
			return;
		}
		fertig = true;
		await tick();
		dankeTitel?.focus();
	}

	function springen(e, feld) {
		e.preventDefault();
		document.getElementById(ZIEL[feld])?.focus();
	}

	/** aria-describedby: Hinweis (falls da) und Fehler (falls da) */
	const beschrieben = (feld, hinweis) =>
		[hinweis, fehler[feld] ? `a-${feld}-fehler` : null].filter(Boolean).join(' ') || undefined;
</script>

<!--
  Klick auf den abgedunkelten Hintergrund schließt. Die Eingaben bleiben erhalten.
  aria-describedby: Der Screenreader liest beim Öffnen auch den Hinweis zu Pflichtfeldern und zur Demo.
-->
<dialog
	bind:this={fenster}
	class="anfrage feld-papier"
	aria-labelledby="anfrage-titel"
	aria-describedby="anfrage-intro"
	onclose={() => ausloeser?.isConnected && ausloeser.focus()}
	onclick={(e) => e.target === fenster && fenster.close()}
>
	<div class="innen">
		<div class="kopf">
			<h2 id="anfrage-titel" class="plakat text-[clamp(1.7rem,5vw,2.4rem)]">
				{t('anfrage.titel')}
			</h2>
			<button type="button" class="zu" onclick={() => fenster.close()}>
				<span aria-hidden="true">×</span>
				<span class="sr-only">{t('anfrage.schliessen')}</span>
			</button>
		</div>

		{#if fertig}
			<div class="danke">
				<span class="haken" aria-hidden="true">✓</span>
				<h3 bind:this={dankeTitel} tabindex="-1" class="plakat text-3xl">
					{t('anfrage.danke', { name: daten.name.trim() })}
				</h3>
				<p class="mt-3 text-lg">{t('anfrage.dankeText')}</p>
				<button type="button" class="taste voll mt-6" onclick={() => fenster.close()}>
					{t('anfrage.fertig')}
				</button>
			</div>
		{:else}
			<p id="anfrage-intro" class="text-text-leise">
				{t('anfrage.intro')}
				{t('kontakt.demo')}
			</p>

			<form novalidate onsubmit={absenden} class="mt-6 grid gap-6">
				{#if liste.length}
					<div bind:this={zusammenfassung} tabindex="-1" class="zusammenfassung">
						<h3 class="font-extrabold">
							{liste.length === 1
								? t('anfrage.fehlerTitel1')
								: t('anfrage.fehlerTitel', { n: liste.length })}
						</h3>
						<ul class="mt-2 grid gap-1">
							{#each liste as feld (feld)}
								<li>
									<a href="#{ZIEL[feld]}" onclick={(e) => springen(e, feld)}>
										{fehler[feld] || pruefen(feld)}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/if}

				<div class="grid gap-6 sm:grid-cols-2">
					<div class="feld">
						<label for="a-name">
							{t('anfrage.name')} <span class="marke">{t('anfrage.pflicht')}</span>
						</label>
						<!-- svelte-ignore a11y_autofocus -->
						<input
							id="a-name"
							autocomplete="name"
							required
							autofocus
							bind:value={daten.name}
							oninput={() => eingabe('name')}
							onblur={() => verlassen('name')}
							aria-invalid={fehler.name ? 'true' : undefined}
							aria-describedby={beschrieben('name')}
						/>
						{#if fehler.name}
							<p id="a-name-fehler" class="fehler">
								<span aria-hidden="true">!</span>{fehler.name}
							</p>
						{/if}
					</div>

					<div class="feld">
						<label for="a-email">
							{t('anfrage.email')} <span class="marke">{t('anfrage.pflicht')}</span>
						</label>
						<input
							id="a-email"
							type="email"
							autocomplete="email"
							spellcheck="false"
							required
							bind:value={daten.email}
							oninput={() => eingabe('email')}
							onblur={() => verlassen('email')}
							aria-invalid={fehler.email ? 'true' : undefined}
							aria-describedby={beschrieben('email', 'a-email-hinweis')}
						/>
						<p id="a-email-hinweis" class="hinweis">{t('anfrage.emailHinweis')}</p>
						{#if fehler.email}
							<p id="a-email-fehler" class="fehler">
								<span aria-hidden="true">!</span>{fehler.email}
							</p>
						{/if}
					</div>
				</div>

				<div class="feld">
					<label for="a-firma">
						{t('anfrage.firma')} <span class="marke leise">{t('anfrage.optional')}</span>
					</label>
					<input id="a-firma" autocomplete="organization" bind:value={daten.firma} />
				</div>

				<!-- Radio-Gruppe: fieldset und legend. Der Fehler hängt über aria-describedby an der Gruppe. -->
				<fieldset class="feld" class:falsch={fehler.art} aria-describedby={beschrieben('art')}>
					<legend>
						{t('anfrage.art')} <span class="marke">{t('anfrage.pflicht')}</span>
					</legend>
					<div class="arten">
						{#each t('anfrage.arten') as name, i (i)}
							<label class="art">
								<input
									id="a-art-{i}"
									type="radio"
									name="anfrage-art"
									value={name}
									required
									bind:group={daten.art}
									onchange={() => {
										beruehrt.art = true;
										eingabe('art');
									}}
									onblur={(e) => {
										if (!e.relatedTarget?.closest?.('.arten')) verlassen('art');
									}}
								/>
								{name}
							</label>
						{/each}
					</div>
					{#if fehler.art}
						<p id="a-art-fehler" class="fehler"><span aria-hidden="true">!</span>{fehler.art}</p>
					{/if}
				</fieldset>

				<div class="feld">
					<label for="a-zeit">
						{t('anfrage.zeit')} <span class="marke leise">{t('anfrage.optional')}</span>
					</label>
					<select id="a-zeit" bind:value={daten.zeit}>
						{#each t('anfrage.zeiten') as name, i (i)}
							<option value={String(i)}>{name}</option>
						{/each}
					</select>
				</div>

				<div class="feld">
					<label for="a-nachricht">
						{t('anfrage.nachricht')} <span class="marke">{t('anfrage.pflicht')}</span>
					</label>
					<textarea
						id="a-nachricht"
						rows="5"
						maxlength={MAX}
						required
						bind:value={daten.nachricht}
						oninput={zaehlen}
						onblur={() => verlassen('nachricht')}
						aria-invalid={fehler.nachricht ? 'true' : undefined}
						aria-describedby={beschrieben('nachricht', 'a-nachricht-hinweis')}></textarea>
					<div class="flex flex-wrap justify-between gap-x-4">
						<p id="a-nachricht-hinweis" class="hinweis">{t('anfrage.nachrichtHinweis')}</p>
						<p class="hinweis tabular-nums" aria-hidden="true">
							{t('anfrage.zeichen', { n: rest, max: MAX })}
						</p>
					</div>
					{#if fehler.nachricht}
						<p id="a-nachricht-fehler" class="fehler">
							<span aria-hidden="true">!</span>{fehler.nachricht}
						</p>
					{/if}
				</div>

				<div class="feld">
					<label class="haekchen">
						<input
							id="a-zustimmung"
							type="checkbox"
							required
							bind:checked={daten.zustimmung}
							onchange={() => {
								beruehrt.zustimmung = true;
								eingabe('zustimmung');
							}}
							aria-invalid={fehler.zustimmung ? 'true' : undefined}
							aria-describedby={beschrieben('zustimmung')}
						/>
						<span>
							{t('anfrage.zustimmung')} <span class="marke">{t('anfrage.pflicht')}</span>
						</span>
					</label>
					{#if fehler.zustimmung}
						<p id="a-zustimmung-fehler" class="fehler">
							<span aria-hidden="true">!</span>{fehler.zustimmung}
						</p>
					{/if}
				</div>

				<div class="flex flex-wrap justify-end gap-3">
					<button type="button" class="taste" onclick={() => fenster.close()}>
						{t('anfrage.abbrechen')}
					</button>
					<button type="submit" class="taste voll">{t('anfrage.senden')}</button>
				</div>
			</form>
		{/if}
	</div>
</dialog>

<style>
	.anfrage {
		width: min(44rem, calc(100vw - 1.5rem));
		max-width: none;
		max-height: calc(100dvh - 1.5rem);
		margin: auto;
		padding: 0;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		box-shadow: var(--schatten-2);
		overscroll-behavior: contain;
	}
	.anfrage::backdrop {
		background: rgb(12 10 9 / 0.6);
		backdrop-filter: blur(6px);
	}
	@media (prefers-reduced-motion: no-preference) {
		.anfrage[open] {
			animation: auftauchen 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes auftauchen {
		from {
			opacity: 0;
			transform: translateY(1.5rem) scale(0.98);
		}
	}
	.innen {
		padding: clamp(1.25rem, 4vw, 2.5rem);
	}
	.kopf {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.75rem;
	}
	.zu {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 3rem;
		height: 3rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-size: 1.6rem;
		line-height: 1;
	}
	.zu:hover {
		background: var(--color-akzent-zart);
	}

	.feld {
		display: grid;
		align-content: start;
		gap: 0.4rem;
		min-width: 0;
	}
	.feld > label,
	legend {
		font-weight: 800;
	}
	legend {
		margin-bottom: 0.4rem;
	}
	.marke {
		margin-left: 0.3rem;
		padding: 0.05rem 0.5rem;
		border-radius: var(--radius-pille);
		background: var(--color-akzent-zart);
		font-size: 0.8rem;
		font-weight: 700;
	}
	.marke.leise {
		background: none;
		border: 1px solid var(--color-rand-stark);
	}
	input:not([type='radio'], [type='checkbox']),
	select,
	textarea {
		width: 100%;
		min-height: 3.1rem;
		padding: 0.6rem 0.9rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		font: inherit;
	}
	textarea {
		resize: vertical;
	}
	:is(input, textarea, select):hover {
		border-color: var(--color-text);
	}
	[aria-invalid='true']:is(input, textarea) {
		border: 2px solid var(--color-warnung);
	}
	.hinweis {
		font-size: 0.9rem;
		color: var(--color-text-leise);
	}
	.fehler {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
		color: var(--color-warnung);
		font-weight: 700;
	}
	.fehler span {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 1.35rem;
		height: 1.35rem;
		margin-top: 0.1rem;
		border-radius: var(--radius-pille);
		background: var(--color-warnung);
		color: var(--color-grund);
		font-weight: 700;
		font-size: 0.85rem;
	}

	.arten {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr));
		gap: 0.5rem;
	}
	.art {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-height: 3.1rem;
		padding: 0.4rem 0.9rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		font-weight: 700;
		cursor: pointer;
	}
	.art:has(:checked) {
		border: 2px solid var(--color-akzent);
		background: var(--color-akzent-zart);
	}
	fieldset.falsch .art {
		border-color: var(--color-warnung);
	}
	.art input,
	.haekchen input {
		width: 1.35rem;
		height: 1.35rem;
		flex-shrink: 0;
		accent-color: var(--color-akzent);
	}
	.haekchen {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		font-weight: 600;
		cursor: pointer;
	}
	.haekchen input {
		margin-top: 0.15rem;
	}

	.zusammenfassung {
		padding: 1rem 1.2rem;
		border-radius: var(--radius-m);
		border: 2px solid var(--color-warnung);
		border-left-width: 0.6rem;
	}
	.zusammenfassung a {
		display: inline-block;
		padding: 0.15rem 0;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.danke {
		padding: 1rem 0 0.5rem;
	}
	.haken {
		display: grid;
		place-items: center;
		width: 4rem;
		height: 4rem;
		margin-bottom: 1rem;
		border-radius: var(--radius-pille);
		background: var(--color-erfolg);
		color: var(--color-grund);
		font-size: 2rem;
		font-weight: 700;
	}
	.danke h3:focus {
		outline: none;
	}
	.danke h3:focus-visible {
		outline: 4px solid var(--color-fokus);
		outline-offset: 4px;
	}
</style>
