<!--
  Stimme und Akzent: alle Stimmen für die Sprache der Seite, nach Region sortiert
  (zum Beispiel Deutsch aus Deutschland, Österreich oder der Schweiz, Englisch aus Großbritannien oder den USA).
  Benutzt im Cockpit und in der Vorlese-Leiste. Die Wahl wird gespeichert (einstellungen.stimme).
  onwahl bekommt den Namen der Stimme mit Region, zum Beispiel "Katja (Deutschland)".
-->
<script>
	import { t, sprache } from '#lib/i18n';
	import { einstellungen } from './einstellungen.svelte.js';
	import { stimmenFuer } from '#lib/labor/sprache.js';
	import { espeakKann } from '#lib/labor/espeak.js';

	let { onwahl, klein = false } = $props();
	const id = $props.id();
	let stimmen = $state([]);
	let espeak = $state(false);

	$effect(() => {
		const s = sprache();
		stimmenFuer(s).then((liste) => (stimmen = liste));
		espeak = espeakKann(s);
	});

	/** "Microsoft Katja Online (Natural) - German (Germany)" wird zu "Katja Online (Natural)" */
	const kurz = (name) =>
		name
			.replace(/\s+-\s+.*$/, '')
			.replace(/^Microsoft\s+/, '')
			.trim();

	function regionName(code) {
		const eigene = t('vorlesen.regionen')[code];
		if (eigene) return eigene;
		try {
			return new Intl.DisplayNames([t('meta.locale')], { type: 'region' }).of(code) ?? code;
		} catch {
			return code;
		}
	}

	const gruppen = $derived.by(() => {
		/** @type {Record<string, SpeechSynthesisVoice[]>} */
		const nachRegion = {};
		for (const s of stimmen) {
			const code = s.lang?.replace('_', '-').split('-')[1]?.toUpperCase() ?? '';
			(nachRegion[code] ??= []).push(s);
		}
		return Object.entries(nachRegion)
			.map(([code, liste]) => ({
				code,
				name: code ? regionName(code) : t('vorlesen.andere'),
				stimmen: liste
			}))
			.sort((a, b) => a.name.localeCompare(b.name));
	});

	function gewaehlt(e) {
		const option = e.currentTarget.selectedOptions[0];
		const gruppe =
			option?.parentElement?.localName === 'optgroup' ? option.parentElement.label : '';
		const name = option?.textContent.trim() ?? '';
		onwahl?.(gruppe ? `${name} (${gruppe})` : name);
	}
</script>

<div class="stimmwahl" class:klein>
	<label for="{id}-stimme" class="legende">{t('vorlesen.akzent')}</label>
	<select id="{id}-stimme" bind:value={einstellungen.stimme} onchange={gewaehlt}>
		<option value="">{t('cockpit.stimmeAuto')}</option>
		{#each gruppen as g (g.code)}
			<optgroup label={g.name}>
				{#each g.stimmen as s (s.voiceURI)}
					<option value={s.voiceURI}>{kurz(s.name)}</option>
				{/each}
			</optgroup>
		{/each}
		{#if espeak}
			<option value="espeak">{t('cockpit.stimmeEspeak')}</option>
		{/if}
	</select>
</div>

<style>
	.stimmwahl {
		display: grid;
		gap: 0.3rem;
	}
	.legende {
		margin: 0.2rem 0 0.1rem 0.3rem;
		font-weight: 750;
	}
	select {
		min-height: 2.9rem;
		max-width: 100%;
		padding: 0 0.8rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		font: inherit;
		font-weight: 700;
	}
	.klein .legende {
		margin: 0;
		font-size: 0.9rem;
	}
	.klein select {
		min-height: 2.75rem;
		border-radius: var(--radius-pille);
	}
</style>
