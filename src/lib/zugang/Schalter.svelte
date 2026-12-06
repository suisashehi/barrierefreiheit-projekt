<!--
  Ein Schalter (Switch) nach dem ARIA-Muster:
  <button role="switch" aria-checked="true|false">. Leertaste und Enter gehen von selbst.
  Der Zustand ist sichtbar durch Position UND Text (an / aus), nicht nur durch Farbe.
-->
<script>
	import { t } from '#lib/i18n';
	let { an = $bindable(false), beschriftung, beschreibung = '', onumschalten } = $props();
	const id = $props.id();
</script>

<button
	type="button"
	role="switch"
	aria-checked={an}
	aria-describedby={beschreibung ? `${id}-info` : undefined}
	class="schalter"
	onclick={() => {
		an = !an;
		onumschalten?.(an);
	}}
>
	<span class="text">
		<span class="block font-bold">{beschriftung}</span>
		{#if beschreibung}<span id="{id}-info" class="block text-sm text-text-leise">
				{beschreibung}
			</span>{/if}
	</span>
	<span class="spur" aria-hidden="true">
		<span class="knopf"></span>
	</span>
	<span class="zustand" aria-hidden="true">{an ? t('schalter.an') : t('schalter.aus')}</span>
</button>

<style>
	.schalter {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		width: 100%;
		min-height: 3rem;
		padding: 0.6rem 0.75rem;
		border-radius: var(--radius-m);
		text-align: left;
		color: var(--color-text);
	}
	.schalter:hover {
		background: var(--color-akzent-zart);
	}
	/* Lange Wörter (zum Beispiel "Autovervollständigen") brechen um, statt seitlich überzulaufen */
	.text {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
		hyphens: auto;
	}
	.spur {
		position: relative;
		flex-shrink: 0;
		width: 3.1rem;
		height: 1.8rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-text-leise);
		background: var(--color-flaeche);
		transition: background-color 0.25s;
	}
	.knopf {
		position: absolute;
		top: 0.15rem;
		left: 0.15rem;
		width: 1.25rem;
		height: 1.25rem;
		border-radius: 50%;
		background: var(--color-text-leise);
		transition: transform 0.25s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	[aria-checked='true'] .spur {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
	}
	[aria-checked='true'] .knopf {
		transform: translateX(1.3rem);
		background: var(--color-auf-akzent);
	}
	/* Windows-Kontrastdesign: Der Knopf bekommt Systemfarben, sonst wäre er unsichtbar */
	@media (forced-colors: active) {
		.knopf {
			forced-color-adjust: none;
			background: CanvasText;
		}
		[aria-checked='true'] .spur {
			forced-color-adjust: none;
			background: Highlight;
			border-color: Highlight;
		}
		[aria-checked='true'] .knopf {
			background: HighlightText;
		}
	}
	.zustand {
		width: 2rem;
		font-size: 0.85rem;
		font-weight: 700;
	}
</style>
