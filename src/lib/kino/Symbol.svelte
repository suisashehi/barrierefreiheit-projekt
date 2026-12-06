<!--
  Kleine Strich-Symbole (24 x 24), selbst gezeichnet.
  Immer aria-hidden: Die Bedeutung steht daneben als Text.
-->
<script>
	let { name, class: klasse = 'size-6' } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	class={klasse}
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#if name === 'rollstuhl'}
		<circle cx="11" cy="4" r="1.6" fill="currentColor" stroke="none" />
		<path d="M11 7v6h5l2.5 5.5M11 10h4.5" />
		<path d="M8 10.5a5.5 5.5 0 1 0 7.2 7" />
	{:else if name === 'untertitel'}
		<rect x="3" y="5" width="18" height="14" rx="2.5" />
		<path d="M10.5 10.2a2.4 2.4 0 1 0 0 3.6M17 10.2a2.4 2.4 0 1 0 0 3.6" />
	{:else if name === 'kopfhoerer'}
		<path d="M4 15v-3a8 8 0 0 1 16 0v3" />
		<rect x="3" y="14" width="4" height="6" rx="1.5" />
		<rect x="17" y="14" width="4" height="6" rx="1.5" />
	{:else if name === 'ohr'}
		<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6" />
		<path d="M10 9a2 2 0 0 1 4 0c0 1.2-1 1.6-1 2.6" />
	{:else if name === 'pfote'}
		<ellipse cx="12" cy="16" rx="4" ry="3.2" />
		<circle cx="6.5" cy="11" r="1.6" />
		<circle cx="9.5" cy="7.2" r="1.6" />
		<circle cx="14.5" cy="7.2" r="1.6" />
		<circle cx="17.5" cy="11" r="1.6" />
	{:else if name === 'brief'}
		<rect x="3" y="5.5" width="18" height="13" rx="2" />
		<path d="M3.5 7l8.5 6 8.5-6" />
	{:else if name === 'messen'}
		<path d="M4 16a8 8 0 1 1 16 0" />
		<path d="M12 16l4-5" />
		<circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none" />
	{:else if name === 'lautsprecher'}
		<path d="M4 10v4h3l5 4V6L7 10z" />
		<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
	{:else if name === 'vorhang'}
		<path d="M3 4h18" />
		<path d="M5 4c0 6 1 11 5 16M19 4c0 6-1 11-5 16" />
		<path d="M4 20h16" />
	{:else if name === 'auge'}
		<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
		<circle cx="12" cy="12" r="3" />
	{:else if name === 'tastatur'}
		<rect x="2.5" y="6" width="19" height="12" rx="2" />
		<path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M8 14h8" />
	{:else if name === 'pfad'}
		<circle cx="5" cy="6" r="2" />
		<circle cx="19" cy="18" r="2" />
		<path d="M7 6h7a3 3 0 0 1 0 6H10a3 3 0 0 0 0 6h7" />
	{:else if name === 'hinweis'}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7.5v5.5M12 16.5h.01" />
	{:else if name === 'pfeil'}
		<path d="M5 12h14M13 6l6 6-6 6" />
	{/if}
</svg>
