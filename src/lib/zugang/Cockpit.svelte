<!--
  Barrierefreiheits-Cockpit: eine Seitenleiste rechts (natives <dialog> mit showModal()).
  - Der Fokus springt hinein und bleibt drin. Escape oder "Schließen" machen zu, der Fokus geht zurück.
  - Jede Änderung gilt sofort, wird gespeichert (localStorage) und angesagt (aria-live).
  - Es gilt auf allen Seiten: Startseite und Labor benutzen dieselbe Komponente.
  - Alle Texte kommen aus dem Wörterbuch (de, en, sq, fr). Im Labor ist es immer Deutsch.
  - Oben: Schnellprofile (mehrere Hilfen mit einem Klick). Unten: Screenreader-Simulator (Taste R).
  - Hier hängen auch die Tastenkürzel, das Leselineal, die Vorlese-Leiste, der Fokus-Modus und die Farbfilter.
-->
<script>
	import { onMount } from 'svelte';
	import { einstellungen, SCHRIFTGROESSEN, ZEILENABSTAENDE } from './einstellungen.svelte.js';
	import { simulator, simulatorUmschalten } from './simulator.svelte.js';
	import { ansagen } from './ansage.svelte.js';
	import { vorleser } from './vorleser.svelte.js';
	import { t, sprache } from '#lib/i18n';
	import { sprich, verstummen } from '#lib/labor/sprache.js';
	import Schalter from './Schalter.svelte';
	import StimmWahl from './StimmWahl.svelte';
	import TempoRegler from './TempoRegler.svelte';
	import ScreenreaderSimulator from './ScreenreaderSimulator.svelte';
	import VorleseLeiste from './VorleseLeiste.svelte';
	import Leselineal from './Leselineal.svelte';
	import KuerzelDialog from './KuerzelDialog.svelte';
	import FokusModus from './FokusModus.svelte';
	import FokusVisualizer from './FokusVisualizer.svelte';
	import AltTexte from './AltTexte.svelte';
	import Befehle from './Befehle.svelte';

	// kompakt: nur das Symbol (z. B. in der Labor-Leiste). Der Name bleibt für Screenreader da.
	let { kompakt = false } = $props();

	let fenster;
	let taste;
	let kuerzelDialog;
	let befehle;
	let offen = $state(false);

	const SCHEMA_WERTE = ['system', 'hell', 'dunkel'];
	const FARB_WERTE = ['aus', 'protan', 'deutan', 'tritan', 'achromat'];
	// Wert und Name in der aktuellen Sprache, zum Beispiel ['hell', 'Light']
	const schemata = $derived(SCHEMA_WERTE.map((w, i) => [w, t('cockpit.schemata')[i]]));
	const farbsichten = $derived(FARB_WERTE.map((w, i) => [w, t('cockpit.farbsichten')[i]]));
	const zeilenArten = $derived(ZEILENABSTAENDE.map((w, i) => [w, t('cockpit.zeilenArten')[i]]));

	// Gespeicherte Werte laden, bevor der $effect unten zum ersten Mal speichert.
	if (typeof window !== 'undefined') einstellungen.laden();

	$effect(() => {
		for (const feld of [
			'schema',
			'bewegung',
			'kontrast',
			'schrift',
			'abstand',
			'zeilen',
			'leseschrift',
			'legasthenie',
			'fokusmodus',
			'hervorheben',
			'lineal',
			'farbsicht',
			'kuerzel',
			'tempo',
			'stimme',
			'visualizer',
			'alttexte'
		])
			einstellungen[feld];
		einstellungen.anwenden();
	});

	onMount(() => {
		// "System": Wechselt das Betriebssystem zwischen Hell und Dunkel, ziehen wir sofort mit.
		const mq = matchMedia('(prefers-color-scheme: dark)');
		const neu = () => einstellungen.anwenden();
		mq.addEventListener('change', neu);
		return () => mq.removeEventListener('change', neu);
	});

	export function oeffnen() {
		fenster?.showModal();
		offen = true;
		// Die Legasthenie-Schrift schon jetzt laden. Sonst springt der Text beim Einschalten zweimal um.
		document.fonts?.load('400 1em OpenDyslexic').catch(() => {});
		document.fonts?.load('700 1em OpenDyslexic').catch(() => {});
		document.fonts?.load('400 1em "Atkinson Hyperlegible Next Variable"').catch(() => {});
		document.fonts?.load('400 1em "Atkinson Hyperlegible Mono Variable"').catch(() => {});
	}

	function probe() {
		verstummen();
		sprich(t('cockpit.probeText'), einstellungen.tempo, sprache(), einstellungen.stimme);
	}

	/** Ansage für einen Schalter: "Leselineal eingeschaltet." */
	const an = (schluessel, wert) =>
		ansagen(t(wert ? 'cockpit.an' : 'cockpit.aus', { name: t(`cockpit.${schluessel}`)[0] }));
	const schriftAnsage = () => ansagen(t('cockpit.ansageSchrift', { n: einstellungen.schrift }));

	const umschalten = (feld) => {
		einstellungen[feld] = !einstellungen[feld];
		an(feld === 'bewegung' ? 'animationen' : feld, einstellungen[feld]);
	};

	/** Schnellprofil an oder aus, mit Ansage. Auch für die Befehle (Strg K). */
	function profil(id) {
		const p = t('cockpit.profile').find((x) => x.id === id);
		const jetztAn = einstellungen.profilUmschalten(id);
		ansagen(
			jetztAn
				? t('cockpit.ansageProfilAn', { name: p.name, text: p.text })
				: t('cockpit.ansageProfilAus', { name: p.name })
		);
	}

	/** Screenreader-Simulator: erst das Cockpit zu, dann an (sonst unterbricht der Fokus-Sprung die Begrüßung) */
	function simulatorStarten() {
		if (fenster?.open) fenster.close();
		setTimeout(simulatorUmschalten, 60);
	}

	/** Alle Aktionen der Tastenkürzel. Die Befehls-Palette (Strg K) benutzt dieselben. */
	const aktionen = {
		'?': () => kuerzelDialog.oeffnen(),
		b: () => oeffnen(),
		v: () => vorleser.umschalten(),
		l: () => umschalten('lineal'),
		f: () => umschalten('fokusmodus'),
		s: () => umschalten('visualizer'),
		t: () => umschalten('alttexte'),
		k: () => umschalten('kontrast'),
		a: () => umschalten('bewegung'),
		d: () => {
			einstellungen.schema = einstellungen.schemaJetzt === 'dunkel' ? 'hell' : 'dunkel';
			const name = schemata.find(([w]) => w === einstellungen.schema)[1];
			ansagen(t('cockpit.ansageSchema', { name }));
		},
		r: () => simulatorUmschalten(),
		'+': () => {
			einstellungen.schriftStufe(1);
			schriftAnsage();
		},
		'-': () => {
			einstellungen.schriftStufe(-1);
			schriftAnsage();
		}
	};

	/*
	  Tastenkürzel:
	  - Strg K oder Cmd K öffnet die Befehle. Das geht immer, auch in einem Feld (keine einzelne Taste).
	  - Einzelne Tasten nur, wenn sie im Cockpit eingeschaltet sind (abschaltbar, WCAG 2.1.4),
	    niemand gerade in einem Feld schreibt, kein Dialog offen ist
	    und keine Strg-, Alt- oder Cmd-Taste mitgedrückt wird.
	*/
	function kuerzel(e) {
		if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
			const offenerDialog = document.querySelector('dialog[open]');
			if (offenerDialog && !offenerDialog.classList.contains('befehle')) return;
			e.preventDefault();
			befehle.umschalten();
			return;
		}
		if (!einstellungen.kuerzel || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
		const ziel = e.target;
		if (
			ziel.closest?.(
				'input, textarea, select, [contenteditable="true"], [role="group"][tabindex], [role="application"]'
			)
		)
			return;
		if (document.querySelector('dialog[open]')) return;
		const aktion = aktionen[e.key.length === 1 ? e.key.toLowerCase() : ''] ?? aktionen[e.key];
		if (!aktion) return;
		e.preventDefault();
		aktion();
	}

	function vorlesenAbHier() {
		fenster.close();
		vorleser.start();
	}
</script>

<svelte:window onkeydown={kuerzel} />

<button
	bind:this={taste}
	type="button"
	class="cockpit-taste"
	class:kompakt
	aria-haspopup="dialog"
	aria-expanded={offen}
	onclick={oeffnen}
>
	<svg viewBox="0 0 24 24" class="size-6" aria-hidden="true">
		<circle cx="12" cy="4.2" r="2" fill="currentColor" />
		<path
			d="M4 8.2c2.7.8 5.3 1.2 8 1.2s5.3-.4 8-1.2M12 9.5v4.5m0 0-3 6.5m3-6.5 3 6.5"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
		/>
	</svg>
	<span class={kompakt ? 'sr-only' : 'max-sm:sr-only xl:max-2xl:sr-only'}>
		{t('cockpit.taste')}
	</span>
</button>

<!-- Klick auf den dunklen Hintergrund schließt (Escape geht sowieso) -->
<dialog
	bind:this={fenster}
	id="cockpit"
	class="schublade feld-papier"
	aria-labelledby="cockpit-titel"
	onclose={() => {
		offen = false;
		taste?.focus();
	}}
	onclick={(e) => e.target === fenster && fenster.close()}
>
	<div class="innen">
		<div class="kopfzeile">
			<div>
				<h2 id="cockpit-titel" class="plakat text-[1.7rem]">{t('cockpit.titel')}</h2>
				<p class="text-sm text-text-leise">{t('cockpit.untertitel')}</p>
			</div>
			<!-- autofocus im Dialog: Beim Öffnen landet der Fokus hier (sonst nimmt Chrome den Scroll-Bereich) -->
			<!-- svelte-ignore a11y_autofocus -->
			<button type="button" class="zu" autofocus onclick={() => fenster.close()}>
				<span aria-hidden="true">×</span>
				<span class="sr-only">{t('cockpit.schliessen')}</span>
			</button>
		</div>

		<section aria-labelledby="g-profile" class="gruppe">
			<h3 id="g-profile">{t('cockpit.profileTitel')}</h3>
			<p class="text-sm text-text-leise">{t('cockpit.profileInfo')}</p>
			<div class="profile mt-2">
				{#each t('cockpit.profile') as p (p.id)}
					<button
						type="button"
						class="profil"
						aria-pressed={einstellungen.profilAn(p.id)}
						onclick={() => profil(p.id)}
					>
						<span class="p-symbol" aria-hidden="true">
							<svg viewBox="0 0 24 24">
								{#if p.id === 'sehen'}
									<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle
										cx="12"
										cy="12"
										r="3"
									/>
								{:else if p.id === 'lesen'}
									<path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4ZM20 5h-5a3 3 0 0 0-3 3" />
								{:else if p.id === 'ruhe'}
									<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
								{:else}
									<rect x="2" y="6" width="20" height="12" rx="2" /><path
										d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"
									/>
								{/if}
							</svg>
						</span>
						<span class="p-text">
							<span class="block font-bold">{p.name}</span>
							<span class="block text-sm text-text-leise">{p.text}</span>
						</span>
						<span class="p-haken" aria-hidden="true"></span>
					</button>
				{/each}
			</div>
		</section>

		<section aria-labelledby="g-ansicht" class="gruppe">
			<h3 id="g-ansicht">{t('cockpit.ansicht')}</h3>
			<fieldset>
				<legend class="legende">{t('cockpit.farbschema')}</legend>
				<div class="wahlen drei">
					{#each schemata as [wert, text] (wert)}
						<label class="wahl">
							<input
								type="radio"
								name="schema"
								value={wert}
								bind:group={einstellungen.schema}
								onchange={() => ansagen(t('cockpit.ansageSchema', { name: text }))}
								class="sr-only"
							/>
							{text}
						</label>
					{/each}
				</div>
			</fieldset>
			<fieldset class="mt-3">
				<legend class="legende">{t('cockpit.schrift')}</legend>
				<div class="wahlen vier">
					{#each SCHRIFTGROESSEN as groesse (groesse)}
						<label class="wahl">
							<input
								type="radio"
								name="schrift"
								value={groesse}
								bind:group={einstellungen.schrift}
								onchange={schriftAnsage}
								class="sr-only"
							/>
							<span aria-hidden="true" class="a" style:font-size="{Number(groesse) / 100}rem">
								A
							</span>
							{groesse}{t('meta.prozent')}
						</label>
					{/each}
				</div>
			</fieldset>
			<fieldset class="mt-3">
				<legend class="legende">{t('cockpit.zeilen')}</legend>
				<div class="wahlen drei">
					{#each zeilenArten as [wert, text] (wert)}
						<label class="wahl">
							<input
								type="radio"
								name="zeilen"
								value={wert}
								bind:group={einstellungen.zeilen}
								onchange={() => ansagen(t('cockpit.ansageZeilen', { name: text }))}
								class="sr-only"
							/>
							<span aria-hidden="true" class="zeilen-bild" data-art={wert}>
								<i></i><i></i><i></i>
							</span>
							{text}
						</label>
					{/each}
				</div>
			</fieldset>
			<div class="mt-2">
				{#each ['kontrast', 'abstand', 'leseschrift', 'legasthenie'] as feld (feld)}
					<Schalter
						bind:an={einstellungen[feld]}
						beschriftung={t(`cockpit.${feld}`)[0]}
						beschreibung={t(`cockpit.${feld}`)[1]}
						onumschalten={(w) => an(feld, w)}
					/>
				{/each}
			</div>
		</section>

		<section aria-labelledby="g-bewegung" class="gruppe">
			<h3 id="g-bewegung">{t('cockpit.bewegungTitel')}</h3>
			<Schalter
				bind:an={einstellungen.bewegung}
				beschriftung={t('cockpit.animationen')[0]}
				beschreibung={t('cockpit.animationen')[1]}
				onumschalten={(w) => an('animationen', w)}
			/>
			{#each ['fokusmodus', 'hervorheben'] as feld (feld)}
				<Schalter
					bind:an={einstellungen[feld]}
					beschriftung={t(`cockpit.${feld}`)[0]}
					beschreibung={t(`cockpit.${feld}`)[1]}
					onumschalten={(w) => an(feld, w)}
				/>
			{/each}
		</section>

		<section aria-labelledby="g-lesen" class="gruppe">
			<h3 id="g-lesen">{t('cockpit.lesenTitel')}</h3>
			<div class="vorlesen">
				<button
					type="button"
					class="taste voll w-full"
					onclick={vorlesenAbHier}
					disabled={!vorleser.moeglich}
				>
					<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
						<path
							d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2-3.7v7.4a4.5 4.5 0 0 0 2-3.7Z"
							fill="currentColor"
						/>
					</svg>
					{t('cockpit.vorlesen')}
				</button>
				<p class="mt-2 text-sm text-text-leise">
					{vorleser.moeglich ? t('cockpit.vorlesenInfo') : t('cockpit.vorlesenKein')}
				</p>
			</div>
			{#if vorleser.moeglich}
				<div class="stimme">
					<StimmWahl onwahl={(name) => ansagen(t('cockpit.ansageStimme', { name }))} />
					<TempoRegler onwahl={(n) => ansagen(t('cockpit.ansageTempo', { n }))} />
					<button type="button" class="taste w-full" onclick={probe}>
						<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
							<path d="M8 5v14l11-7z" fill="currentColor" />
						</svg>
						{t('cockpit.probe')}
					</button>
				</div>
			{/if}
			<Schalter
				bind:an={einstellungen.lineal}
				beschriftung={t('cockpit.lineal')[0]}
				beschreibung={t('cockpit.lineal')[1]}
				onumschalten={(w) => an('lineal', w)}
			/>
		</section>

		<section aria-labelledby="g-farbe" class="gruppe">
			<h3 id="g-farbe">{t('cockpit.farbeTitel')}</h3>
			<fieldset>
				<legend class="text-sm text-text-leise">{t('cockpit.farbeInfo')}</legend>
				<div class="wahlen zwei mt-2">
					{#each farbsichten as [wert, text] (wert)}
						<label class="wahl">
							<input
								type="radio"
								name="farbsicht"
								value={wert}
								bind:group={einstellungen.farbsicht}
								onchange={() => ansagen(t('cockpit.ansageFarbe', { name: text }))}
								class="sr-only"
							/>
							{text}
						</label>
					{/each}
				</div>
			</fieldset>
		</section>

		<section aria-labelledby="g-pruefen" class="gruppe">
			<h3 id="g-pruefen">{t('cockpit.pruefenTitel')}</h3>
			<div class="simulator">
				<button type="button" class="taste voll w-full" onclick={simulatorStarten}>
					<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
						<path
							d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z M4 20 20 4"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
						/>
					</svg>
					{simulator.an ? t('screenreader.beenden') : t('cockpit.screenreader')[0]}
				</button>
				<p class="mt-2 text-sm text-text-leise">{t('cockpit.screenreader')[1]}</p>
			</div>
			{#each ['visualizer', 'alttexte'] as feld (feld)}
				<Schalter
					bind:an={einstellungen[feld]}
					beschriftung={t(`cockpit.${feld}`)[0]}
					beschreibung={t(`cockpit.${feld}`)[1]}
					onumschalten={(w) => an(feld, w)}
				/>
			{/each}
		</section>

		<section aria-labelledby="g-tastatur" class="gruppe">
			<h3 id="g-tastatur">{t('cockpit.tastaturTitel')}</h3>
			<Schalter
				bind:an={einstellungen.kuerzel}
				beschriftung={t('cockpit.kuerzel')[0]}
				beschreibung={t('cockpit.kuerzel')[1]}
				onumschalten={(w) => an('kuerzel', w)}
			/>
			<button
				type="button"
				class="taste mt-2 w-full"
				onclick={() => {
					fenster.close();
					kuerzelDialog.oeffnen();
				}}
			>
				{t('cockpit.alleKuerzel')}
			</button>
			<button
				type="button"
				class="taste mt-2 w-full"
				onclick={() => {
					fenster.close();
					befehle.oeffnen();
				}}
			>
				{t('cockpit.befehle')}
				<kbd class="befehl-taste">{t('kuerzel.strg')} K</kbd>
			</button>
		</section>

		<button
			type="button"
			class="zuruecksetzen"
			onclick={() => {
				einstellungen.zuruecksetzen();
				ansagen(t('cockpit.ansageReset'));
			}}
		>
			{t('cockpit.zuruecksetzen')}
		</button>
	</div>
</dialog>

<KuerzelDialog bind:this={kuerzelDialog} />
<VorleseLeiste />
<Leselineal />
<FokusModus />
<FokusVisualizer />
<AltTexte />
<Befehle bind:this={befehle} {aktionen} {profil} />
<ScreenreaderSimulator />

<!-- Farbfilter für "Farbsehen ausprobieren" (Machado, Oliveira und Fernandes 2009) -->
<svg aria-hidden="true" focusable="false" class="absolute h-0 w-0 overflow-hidden">
	<defs>
		<filter id="cockpit-protan" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="cockpit-deutan" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="cockpit-tritan" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.303900 0 0  0 0 0 1 0"
			/>
		</filter>
		<filter id="cockpit-achromat" color-interpolation-filters="linearRGB">
			<feColorMatrix
				type="matrix"
				values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
			/>
		</filter>
	</defs>
</svg>

<style>
	.befehl-taste {
		margin-left: 0.4rem;
		padding: 0.05rem 0.45rem;
		border-radius: var(--radius-s);
		border: 1px solid currentColor;
		font-family: var(--font-mono);
		font-size: 0.8rem;
	}
	.profile {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}
	.profil {
		position: relative;
		display: grid;
		align-content: start;
		gap: 0.45rem;
		min-height: 6.5rem;
		padding: 0.8rem 0.85rem;
		border-radius: var(--radius-m);
		border: 2px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		text-align: left;
		transition:
			border-color 0.2s,
			background-color 0.2s;
	}
	.profil:hover {
		border-color: var(--color-text);
	}
	.p-symbol svg {
		width: 1.6rem;
		height: 1.6rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	/* An: dicker Rand in Akzentfarbe UND ein Haken oben rechts (nicht nur Farbe) */
	.profil[aria-pressed='true'] {
		border-color: var(--color-akzent);
		background: var(--color-akzent-zart);
		box-shadow: inset 0 0 0 1px var(--color-akzent);
	}
	.p-haken {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		width: 1.3rem;
		height: 1.3rem;
		border-radius: 50%;
		border: 2px solid var(--color-rand-stark);
	}
	.profil[aria-pressed='true'] .p-haken {
		border-color: var(--color-akzent);
		background: var(--color-akzent);
	}
	.profil[aria-pressed='true'] .p-haken::after {
		content: '';
		position: absolute;
		left: 0.33rem;
		top: 0.12rem;
		width: 0.36rem;
		height: 0.66rem;
		border: solid var(--color-auf-akzent);
		border-width: 0 0.18rem 0.18rem 0;
		transform: rotate(45deg);
	}
	@media (forced-colors: active) {
		.profil[aria-pressed='true'] {
			border-color: Highlight;
			outline: 2px solid Highlight;
		}
	}
	.simulator {
		padding: 0.2rem 0.3rem 0.8rem;
	}
	.stimme {
		display: grid;
		gap: 0.6rem;
		padding: 0.2rem 0.3rem 0.8rem;
	}
	/* Kleines Bild für den Zeilenabstand: drei Striche, mehr oder weniger Abstand */
	.zeilen-bild {
		display: grid;
		align-content: center;
		gap: 3px;
		width: 1.4rem;
		height: 1.1rem;
		margin-bottom: 0.15rem;
	}
	.zeilen-bild[data-art='weit'] {
		gap: 5px;
	}
	.zeilen-bild[data-art='sehr-weit'] {
		gap: 7px;
	}
	.zeilen-bild i {
		display: block;
		height: 2px;
		border-radius: var(--radius-s);
		background: currentColor;
	}
	.cockpit-taste {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.9rem;
		padding: 0.45rem 1.15rem 0.45rem 0.85rem;
		border-radius: var(--radius-pille);
		background: var(--color-text);
		color: var(--color-grund);
		font-weight: 750;
		transition:
			transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
			box-shadow 0.25s;
	}
	.cockpit-taste:hover {
		transform: translateY(-1px);
		box-shadow: 0 8px 20px -8px rgb(12 10 9 / 0.5);
	}
	.kompakt {
		justify-content: center;
		width: 2.9rem;
		padding: 0;
	}
	@media (max-width: 639px) {
		.cockpit-taste {
			justify-content: center;
			width: 2.9rem;
			padding: 0;
		}
	}

	/* Die Seitenleiste */
	.schublade {
		margin: 0 0 0 auto;
		/*
		  Feste Breite in Pixeln (nicht rem): Wählt man eine andere Schriftgröße, bleibt das Cockpit gleich breit.
		  Sonst springt die ganze Leiste unter der Maus zur Seite. Der Text darin bricht einfach um.
		*/
		width: min(480px, 100vw);
		max-width: 100vw;
		height: 100dvh;
		max-height: 100dvh;
		padding: 0;
		border: 0;
		border-left: 1px solid var(--color-rand);
		background: var(--color-grund);
		color: var(--color-text);
		box-shadow: -40px 0 90px -40px rgb(6 6 28 / 0.6);
		text-align: left;
		letter-spacing: normal;
		/*
		  Das Fenster selbst scrollt (nicht ein Kasten darin). Mit "Farbsehen" liegt ein Filter auf <html>.
		  Ein Scroll-Kasten im Dialog wurde dann in Chrome leer gezeichnet: Das Cockpit verschwand.
		  Den Platz beim Wechsel hält einstellungen.svelte.js fest (am bedienten Element, nicht oben).
		*/
		overflow-y: auto;
		overscroll-behavior: contain;
		overflow-anchor: none;
		/* Der klebende Titel oben verdeckt nie das Element mit dem Fokus (WCAG 2.4.11) */
		scroll-padding-block: 7rem 1rem;
	}
	.schublade::backdrop {
		background: rgb(6 6 28 / 0.38);
	}
	@media (prefers-reduced-motion: no-preference) {
		.schublade[open] {
			animation: hereinschieben 0.42s cubic-bezier(0.2, 0.85, 0.2, 1);
		}
		.schublade[open]::backdrop {
			animation: einblenden 0.3s ease-out;
		}
	}
	@keyframes hereinschieben {
		from {
			transform: translateX(100%);
		}
	}
	@keyframes einblenden {
		from {
			opacity: 0;
		}
	}
	.innen {
		padding: 0 1.25rem 2rem;
	}
	.kopfzeile {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-inline: -1.25rem;
		padding: 1.4rem 1.25rem 1rem;
		background: var(--color-grund);
		border-bottom: 1px solid var(--color-rand);
	}
	.zu {
		display: grid;
		flex-shrink: 0;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		border: 1px solid var(--color-text-leise);
		font-size: 1.6rem;
		line-height: 1;
		transition: background-color 0.2s;
	}
	.zu:hover {
		background: var(--color-akzent-zart);
	}

	.gruppe {
		margin-top: 1.25rem;
		padding: 0.9rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
	}
	.gruppe h3 {
		margin: 0 0 0.5rem 0.3rem;
		font-size: 0.95rem;
		font-weight: 800;
		letter-spacing: 0.01em;
		color: var(--color-text-leise);
	}
	.legende {
		margin: 0.2rem 0 0.4rem 0.3rem;
		font-weight: 750;
	}
	.wahlen {
		display: grid;
		gap: 0.4rem;
	}
	.drei {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
	.vier {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
	.zwei {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	/* Auswahl-Pillen: Rand mit 3:1 Kontrast, gewählt = gefüllt UND dicker Rand (nicht nur Farbe) */
	.wahl {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.05rem;
		min-height: 2.9rem;
		padding: 0.35rem 0.5rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-text-leise);
		background: var(--color-grund);
		font-size: 0.9rem;
		font-weight: 700;
		text-align: center;
		line-height: 1.2;
		cursor: pointer;
		overflow-wrap: anywhere;
		transition:
			background-color 0.2s,
			color 0.2s;
	}
	.wahl:hover {
		background: var(--color-akzent-zart);
	}
	.wahl:has(:checked) {
		background: var(--color-text);
		border-color: var(--color-text);
		color: var(--color-grund);
		box-shadow: inset 0 0 0 2px var(--color-grund);
	}
	.wahl:has(:focus-visible) {
		outline: 4px solid var(--color-fokus);
		outline-offset: 3px;
		box-shadow: 0 0 0 3px var(--color-text);
	}
	.a {
		font-weight: 800;
		line-height: 1;
	}
	.vorlesen {
		padding: 0.4rem 0.3rem 0.6rem;
	}
	.zuruecksetzen {
		width: 100%;
		min-height: 3rem;
		margin-top: 1.25rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-text-leise);
		font-weight: 750;
		transition: background-color 0.2s;
	}
	.zuruecksetzen:hover {
		background: var(--color-akzent-zart);
	}

	@media (forced-colors: active) {
		.wahl:has(:checked) {
			forced-color-adjust: none;
			background: Highlight;
			color: HighlightText;
			border-color: Highlight;
		}
	}
</style>
