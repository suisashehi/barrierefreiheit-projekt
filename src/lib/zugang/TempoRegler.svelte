<!--
  Sprechtempo als Schieberegler: 0,5× bis 2×, in Schritten von 0,1.
  Ein echtes <input type="range">: Pfeiltasten, Pos1, Ende und Touch gehen von selbst.
  aria-valuetext sagt "1,2×" statt "1.2". onwahl kommt erst beim Loslassen (change), nicht bei jedem Pixel.
-->
<script>
	import { t, zahl } from '#lib/i18n';
	import { einstellungen } from './einstellungen.svelte.js';

	let { onwahl, klein = false } = $props();
	const id = $props.id();
	const text = $derived(`${zahl(Number(einstellungen.tempo), 1)}×`);
</script>

<div class="tempo" class:klein>
	<label for="{id}-tempo" class="legende">{t('cockpit.tempo')}</label>
	<div class="zeile">
		<span class="ende" aria-hidden="true">{t('vorlesen.langsam')}</span>
		<input
			id="{id}-tempo"
			type="range"
			min="0.5"
			max="2"
			step="0.1"
			bind:value={einstellungen.tempo}
			aria-valuetext={text}
			onchange={() => onwahl?.(text)}
		/>
		<span class="ende" aria-hidden="true">{t('vorlesen.schnell')}</span>
		<output for="{id}-tempo" aria-hidden="true">{text}</output>
	</div>
</div>

<style>
	.tempo {
		display: grid;
		gap: 0.3rem;
	}
	.legende {
		margin: 0.2rem 0 0.1rem 0.3rem;
		font-weight: 750;
	}
	.zeile {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 2.75rem;
	}
	.ende {
		font-size: 0.85rem;
		color: var(--color-text-leise);
	}
	input {
		flex: 1;
		min-width: 5rem;
		height: 2.75rem;
		accent-color: var(--color-akzent);
		cursor: pointer;
	}
	output {
		min-width: 3.2rem;
		padding: 0.15rem 0.55rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-text-leise);
		font-weight: 800;
		text-align: center;
		font-variant-numeric: tabular-nums;
	}
	.klein .legende {
		margin: 0;
		font-size: 0.9rem;
	}
</style>
