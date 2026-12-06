<!--
  Layout für alle Seiten im Labor (Vorher und Nachher).
  Reihenfolge im DOM: zuerst die Kino-Seite, dann die Werkzeugleiste.
  So ist das Labor für Tastatur und Screenreader am Ende und stört die Seite nicht.
-->
<script>
	import Buehne from '#lib/labor/Buehne.svelte';
	import Dock from '#lib/labor/Dock.svelte';
	import Panel from '#lib/labor/Panel.svelte';

	let { children } = $props();
</script>

<Buehne>
	{@render children()}
</Buehne>
<Dock />
<Panel />
