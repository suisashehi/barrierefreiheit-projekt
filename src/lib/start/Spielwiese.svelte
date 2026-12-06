<!--
  Komponenten-Spielwiese: vier Bausteine (Taste, Formular, Dialog, Akkordeon) live zum Ausprobieren.
  - Rechts schaltet man einzelne WCAG-Regeln an und aus. Links ändert sich der echte Baustein sofort.
  - Darunter steht, was ein Screenreader über das Element weiß (Rolle, Name, Zustand, Beschreibung)
    und ob man es mit Tab erreicht. Das rechnen wir aus dem echten DOM aus (beschreiben.js).
  - Der HTML-Code wird live aus der Seite gelesen (htmlCode.js). Er stimmt also immer.
  Barrierefreiheit der Spielwiese selbst:
  - Tabs nach dem W3C-Muster (Pfeiltasten, Pos1, Ende, roving tabindex). Ein Panel für alle Tabs.
  - Die Tafel "So sieht es ein Screenreader" ist kein Live-Bereich: Screenreader-Nutzer hören das schon selbst.
  - Mit allen Regeln an ist alles sauber. Fehler gibt es nur, wenn man sie selbst einschaltet (Hinweis oben).
-->
<script>
	import { onMount, tick } from 'svelte';
	import { t, sprache } from '#lib/i18n';
	import { enthuellen, lichtschiene } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { beschreiben, mitTabErreichbar, verbinden } from '#lib/zugang/beschreiben.js';
	import { kannSprechen, sprich, verstummen } from '#lib/labor/sprache.js';
	import Schalter from '#lib/zugang/Schalter.svelte';
	import { htmlCode } from '#lib/spielwiese/htmlCode.js';
	import KnopfDemo from '#lib/spielwiese/KnopfDemo.svelte';
	import FormularDemo from '#lib/spielwiese/FormularDemo.svelte';
	import DialogDemo from '#lib/spielwiese/DialogDemo.svelte';
	import AkkordeonDemo from '#lib/spielwiese/AkkordeonDemo.svelte';
	import Titel from './Titel.svelte';

	const BAUSTEINE = {
		knopf: KnopfDemo,
		formular: FormularDemo,
		dialog: DialogDemo,
		akkordeon: AkkordeonDemo
	};
	const IDS = Object.keys(BAUSTEINE);
	const tabs = $derived(t('spielwiese.tabs'));

	// Alle Regeln am Anfang an. Die Namen der Regeln stehen im Wörterbuch (gleiche Reihenfolge).
	const regeln = $state(
		Object.fromEntries(
			IDS.map((id) => [
				id,
				Object.fromEntries(t(`spielwiese.${id}.regeln`).map((r) => [r.id, true]))
			])
		)
	);

	let aktiv = $state('knopf');
	const Baustein = $derived(BAUSTEINE[aktiv]);
	const liste = $derived(t(`spielwiese.${aktiv}.regeln`));
	const anzahlAn = $derived(liste.filter((r) => regeln[aktiv][r.id]).length);
	const fehler = $derived(liste.length - anzahlAn);

	async function tabTaste(e, index) {
		let neu = null;
		if (e.key === 'ArrowRight') neu = (index + 1) % IDS.length;
		if (e.key === 'ArrowLeft') neu = (index - 1 + IDS.length) % IDS.length;
		if (e.key === 'Home') neu = 0;
		if (e.key === 'End') neu = IDS.length - 1;
		if (neu === null) return;
		e.preventDefault();
		aktiv = IDS[neu];
		await tick();
		document.getElementById(`sw-tab-${aktiv}`)?.focus();
	}

	function alle(wert) {
		for (const r of liste) regeln[aktiv][r.id] = wert;
		ansagen(
			wert ? t('spielwiese.ansageAlleAn') : t('spielwiese.ansageAlleAus', { n: liste.length })
		);
	}

	// ===== Was ein Screenreader über den Baustein weiß =====
	let buehne = $state();
	/** @type {any} */
	let info = $state(null);
	let code = $state('');

	/** Ist der Fokus auf der Bühne, beschreiben wir dieses Element. Sonst das Hauptelement (data-ziel). */
	function messen() {
		if (!buehne) return;
		const fokus = document.activeElement;
		const imFokus = fokus && fokus !== buehne && buehne.contains(fokus);
		const el = imFokus ? fokus : buehne.querySelector('[data-ziel]');
		code = htmlCode(buehne.querySelector('[data-baustein]')?.parentElement ?? null);
		if (!el) {
			info = null;
			return;
		}
		info = { ...beschreiben(el, { mitBeschreibung: true }), erreichbar: mitTabErreichbar(el) };
		// Im Dialog sagt ein Screenreader zuerst Name, Rolle und Text vom Dialog (nur mit role="dialog")
		const dialog = el.closest('[role="dialog"]');
		if (dialog && dialog !== el && buehne.contains(dialog)) {
			info.sprechtext = verbinden([
				beschreiben(dialog, { mitBeschreibung: true }).sprechtext,
				info.sprechtext
			]);
		}
	}

	// Neu messen bei jeder Änderung auf der Bühne (Attribute, Text, neue Elemente) und bei jedem Fokus
	$effect(() => {
		if (!buehne) return;
		let rahmen = 0;
		const bald = () => {
			if (rahmen) return;
			rahmen = requestAnimationFrame(() => {
				rahmen = 0;
				messen();
			});
		};
		const beobachter = new MutationObserver(bald);
		beobachter.observe(buehne, {
			subtree: true,
			childList: true,
			attributes: true,
			characterData: true
		});
		document.addEventListener('focusin', bald);
		document.addEventListener('focusout', bald);
		messen();
		return () => {
			cancelAnimationFrame(rahmen);
			beobachter.disconnect();
			document.removeEventListener('focusin', bald);
			document.removeEventListener('focusout', bald);
		};
	});

	const sprechtext = $derived(info?.sprechtext ?? '');
	// Erst im Browser prüfen (beim Vorrendern auf dem Server gibt es keine Sprachausgabe)
	let kannHoeren = $state(false);
	onMount(() => (kannHoeren = kannSprechen(sprache())));

	function anhoeren() {
		verstummen();
		sprich(
			sprechtext || t('spielwiese.sagtNichts'),
			einstellungen.tempo,
			sprache(),
			einstellungen.stimme
		);
	}
</script>

<section id="spielwiese" class="feld-blau bogen" aria-labelledby="spielwiese-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="spielwiese-titel" class="abschnitt-titel max-w-[16ch]" {@attach enthuellen}>
			<Titel text={t('spielwiese.titel')} />
		</h2>
		<p class="vorspann">{t('spielwiese.vorspann')}</p>

		<div
			role="tablist"
			aria-label={t('spielwiese.tablist')}
			class="reiter mt-12"
			{@attach lichtschiene}
		>
			{#each tabs as [id, name], i (id)}
				<button
					type="button"
					role="tab"
					id="sw-tab-{id}"
					aria-selected={aktiv === id}
					aria-controls="sw-panel"
					tabindex={aktiv === id ? 0 : -1}
					onclick={() => (aktiv = id)}
					onkeydown={(e) => tabTaste(e, i)}
				>
					<span class="symbol" aria-hidden="true">
						{#if id === 'knopf'}
							<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="5" /></svg>
						{:else if id === 'formular'}
							<svg viewBox="0 0 24 24">
								<rect x="3" y="5" width="18" height="6" rx="2" /><path d="M3 16h10M3 19h6" />
							</svg>
						{:else if id === 'dialog'}
							<svg viewBox="0 0 24 24">
								<rect x="2" y="3" width="20" height="18" rx="3" /><rect
									x="6"
									y="8"
									width="12"
									height="8"
									rx="2"
								/>
							</svg>
						{:else}
							<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18M17 4l2 2 2-2" /></svg>
						{/if}
					</span>
					{name}
				</button>
			{/each}
		</div>

		<div
			role="tabpanel"
			id="sw-panel"
			aria-labelledby="sw-tab-{aktiv}"
			class="panel mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
		>
			<div class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
				<!-- Bühne: der echte Baustein -->
				<div class="buehne-rahmen feld-papier">
					<div class="buehne-kopf">
						<h3 class="text-lg font-extrabold">{t(`spielwiese.${aktiv}.kopf`)}</h3>
						<p class="urteil" class:gut={!fehler}>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								{#if fehler}
									<path d="M12 3 2 21h20L12 3Z" /><path d="M12 10v5m0 3v.01" class="strich" />
								{:else}
									<circle cx="12" cy="12" r="10" /><path d="m7.5 12.5 3 3 6-6.5" class="strich" />
								{/if}
							</svg>
							{fehler === 0
								? t('spielwiese.heil')
								: fehler === 1
									? t('spielwiese.kaputt1')
									: t('spielwiese.kaputt', { n: fehler })}
						</p>
					</div>
					<p class="hinweis">{t(`spielwiese.${aktiv}.hinweis`)}</p>
					<div class="buehne" bind:this={buehne}>
						{#key aktiv}
							<Baustein regeln={regeln[aktiv]} />
						{/key}
					</div>
				</div>

				<!-- Was ein Screenreader weiß. Kein Live-Bereich (siehe oben). -->
				<section class="tafel feld-tusche" aria-labelledby="sw-sieht">
					<div class="flex flex-wrap items-center justify-between gap-3">
						<h3 id="sw-sieht" class="font-extrabold">{t('spielwiese.sieht')}</h3>
						{#if kannHoeren}
							<button type="button" class="klein" onclick={anhoeren}>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path
										d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2-3.7v7.4a4.5 4.5 0 0 0 2-3.7Z"
									/>
								</svg>
								{t('spielwiese.anhoeren')}
							</button>
						{/if}
					</div>
					<p class="sprechtext">
						{sprechtext ? t('spielwiese.sagt', { text: sprechtext }) : t('spielwiese.sagtNichts')}
					</p>
					{#if info}
						<dl class="werte">
							<div>
								<dt>{t('spielwiese.rolle')}</dt>
								<dd class:fehlt={!info.rolle}>{info.rolle || t('spielwiese.keineRolle')}</dd>
							</div>
							<div>
								<dt>{t('spielwiese.name')}</dt>
								<dd class:fehlt={!info.name} class:schwach={info.quelle === 'placeholder'}>
									{info.name || t('spielwiese.keinName')}
									{#if info.quelle}
										<span class="quelle">{t(`spielwiese.quellen.${info.quelle}`)}</span>
									{/if}
								</dd>
							</div>
							<div>
								<dt>{t('spielwiese.zustand')}</dt>
								<dd>{info.zustaende.join(', ') || t('spielwiese.keinZustand')}</dd>
							</div>
							<div>
								<dt>{t('spielwiese.beschreibung')}</dt>
								<dd>{info.beschreibung || t('spielwiese.keineBeschreibung')}</dd>
							</div>
							<div>
								<dt>{t('spielwiese.tastatur')}</dt>
								<dd class:fehlt={!info.erreichbar}>
									{info.erreichbar ? t('spielwiese.erreichbar') : t('spielwiese.nichtErreichbar')}
								</dd>
							</div>
						</dl>
					{/if}
					<details class="code mt-4">
						<summary>{t('spielwiese.code')}</summary>
						<p class="mt-2 text-sm text-text-leise">{t('spielwiese.codeInfo')}</p>
						<!-- tabindex: Bei langen Zeilen kann man den Code mit der Tastatur seitlich scrollen -->
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" aria-label={t('spielwiese.code')}><code>{code}</code></pre>
					</details>
				</section>
			</div>

			<!-- Regeln -->
			<fieldset class="regeln">
				<legend class="text-2xl font-extrabold">{t('spielwiese.regelnTitel')}</legend>
				<p class="stand">
					<span class="text-lg font-bold">
						{t('spielwiese.stand', { n: anzahlAn, m: liste.length })}
					</span>
					<span class="leiste" aria-hidden="true">
						<span style:transform="scaleX({anzahlAn / liste.length})"></span>
					</span>
				</p>
				<p class="mt-1 text-text-leise">{t('spielwiese.regelnInfo')}</p>
				<div class="mt-3 grid gap-1">
					{#each liste as r (r.id)}
						<Schalter
							bind:an={regeln[aktiv][r.id]}
							beschriftung={r.name}
							beschreibung="{r.text} WCAG {r.wcag}"
							onumschalten={(w) => ansagen(t(w ? 'cockpit.an' : 'cockpit.aus', { name: r.name }))}
						/>
					{/each}
				</div>
				<div class="mt-4 flex flex-wrap gap-3">
					<button type="button" class="taste voll" onclick={() => alle(true)} disabled={!fehler}>
						{t('spielwiese.alleAn')}
					</button>
					<button type="button" class="taste" onclick={() => alle(false)} disabled={!anzahlAn}>
						{t('spielwiese.alleAus')}
					</button>
				</div>
			</fieldset>
		</div>
	</div>
</section>

<style>
	/* Tabs: Pillen mit Symbol. Gewählt = gelb gefüllt UND dicker Rand (nicht nur Farbe) */
	.reiter {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	[role='tab'] {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 3.25rem;
		padding: 0.5rem 1.4rem 0.5rem 1rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-rand-stark);
		color: var(--color-text);
		font-size: 1.1rem;
		font-weight: 800;
		transition:
			background-color 0.2s,
			color 0.2s,
			border-color 0.2s;
	}
	[role='tab']:hover {
		border-color: var(--color-text);
	}
	[role='tab'][aria-selected='true'] {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
		color: var(--color-auf-akzent);
		box-shadow: inset 0 0 0 2px var(--color-auf-akzent);
	}
	.symbol svg {
		width: 1.4rem;
		height: 1.4rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.buehne-rahmen {
		border-radius: var(--radius-l);
		padding: 1.2rem 1.2rem 1.4rem;
		box-shadow: var(--schatten-2);
	}
	.buehne-kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}
	.urteil {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.25rem 0.8rem 0.25rem 0.5rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-warnung);
		color: var(--color-warnung);
		font-weight: 800;
		font-size: 0.95rem;
	}
	.urteil.gut {
		border-color: var(--color-erfolg);
		color: var(--color-erfolg);
	}
	.urteil svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: currentColor;
	}
	.urteil .strich {
		fill: none;
		stroke: var(--color-grund);
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.hinweis {
		margin-top: 0.3rem;
		color: var(--color-text-leise);
	}
	/* Die Bühne: ein feines Punkteraster wie eine Arbeitsfläche */
	.buehne {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 19rem;
		margin-top: 1rem;
		padding: 1.5rem 1rem;
		border-radius: var(--radius-m);
		background-color: var(--color-flaeche);
		background-image: radial-gradient(circle, var(--color-rand-stark) 1px, transparent 1.4px);
		background-size: 18px 18px;
		border: 1px dashed var(--color-rand-stark);
	}

	.tafel {
		border-radius: var(--radius-l);
		padding: 1.3rem 1.4rem 1.4rem;
		border: 1px solid var(--color-rand);
	}
	.klein {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.75rem;
		padding: 0 1rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-text-leise);
		font-weight: 800;
	}
	.klein:hover {
		background: var(--color-akzent-zart);
	}
	.klein svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: currentColor;
	}
	.sprechtext {
		margin-top: 0.8rem;
		font-family: var(--font-plakat);
		font-weight: 800;
		font-size: clamp(1.15rem, 2vw, 1.45rem);
		line-height: 1.25;
		color: var(--color-akzent);
		overflow-wrap: anywhere;
	}
	.werte {
		display: grid;
		gap: 0.35rem 1rem;
		margin-top: 1rem;
	}
	.werte div {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr);
		gap: 0.8rem;
		padding-top: 0.35rem;
		border-top: 1px solid var(--color-rand);
	}
	@media (max-width: 480px) {
		.werte div {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
		}
	}
	.werte dt {
		color: var(--color-text-leise);
	}
	.werte dd {
		font-weight: 700;
		overflow-wrap: anywhere;
	}
	/* Fehlt etwas Wichtiges: Text in Warnfarbe UND ein Kreuz davor (nicht nur Farbe) */
	.werte dd.fehlt {
		color: var(--color-warnung);
	}
	.werte dd.fehlt::before {
		content: '✕ ';
	}
	.werte dd.schwach::after {
		content: ' ⚠';
	}
	.quelle {
		display: block;
		font-weight: 400;
		font-size: 0.9rem;
		color: var(--color-text-leise);
	}
	.code summary {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		cursor: pointer;
		font-weight: 800;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.code pre {
		margin-top: 0.6rem;
		padding: 1rem 1.1rem;
		border-radius: var(--radius-m);
		background: color-mix(in srgb, var(--color-grund) 70%, #000000);
		border: 1px solid var(--color-rand);
		overflow-x: auto;
		font-size: 0.88rem;
		line-height: 1.55;
		tab-size: 2;
	}

	/* fieldset ist sonst nie schmaler als sein Inhalt (min-width: min-content) */
	.regeln {
		min-width: 0;
		align-self: start;
		padding: 1.4rem 1.2rem 1.4rem 1.2rem;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: color-mix(in srgb, var(--color-grund) 82%, #ffffff 18%);
	}
	@supports (backdrop-filter: blur(1px)) {
		.regeln {
			background: color-mix(in srgb, var(--color-flaeche) 70%, transparent);
			backdrop-filter: blur(18px) saturate(1.3);
		}
	}
	/* Die Legende sitzt sonst auf dem Rahmen. float holt sie in die Box. */
	.regeln legend {
		float: left;
		width: 100%;
		padding: 0;
	}
	.regeln legend + * {
		clear: both;
	}
	.stand {
		display: grid;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.leiste {
		display: block;
		height: 0.6rem;
		border-radius: var(--radius-pille);
		background: var(--color-akzent-zart);
		overflow: hidden;
	}
	.leiste span {
		display: block;
		height: 100%;
		background: var(--color-akzent);
		transform-origin: left;
		transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	@media (prefers-reduced-motion: reduce) {
		.leiste span,
		[role='tab'] {
			transition: none;
		}
	}
	@media (forced-colors: active) {
		.leiste span {
			background: Highlight;
		}
	}
</style>
