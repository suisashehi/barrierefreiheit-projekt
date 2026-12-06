<!--
  Abschnitts-Titel mit Licht-Punkt: Der Schlusspunkt leuchtet in Gold. Das ist der Punkt aus "Punkto".
  - Der Titel bleibt ein ganz normaler Satz. Screenreader lesen ihn wie immer, nur der Punkt hat eine Farbe.
  - Endet der Titel anders (zum Beispiel mit "?"), bleibt er, wie er ist.
  - Wenn die Überschrift aufsteigt (.maske.offen), glimmt der Punkt einmal auf (layout.css, .lichtpunkt).
-->
<script>
	let { text } = $props();
	const mitPunkt = $derived(text.endsWith('.'));
</script>

{mitPunkt ? text.slice(0, -1) : text}{#if mitPunkt}<span class="lichtpunkt">.</span>{/if}
