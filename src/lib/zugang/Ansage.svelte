<!-- Zwei unsichtbare Live-Bereiche. Sie sind immer im DOM, damit Screenreader Änderungen bemerken. -->
<script>
	import { ansage } from './ansage.svelte.js';
</script>

<div class="sr-only" role="status" aria-live="polite">{ansage.hoeflich}</div>
<div class="sr-only" role="alert" aria-live="assertive">{ansage.dringend}</div>
