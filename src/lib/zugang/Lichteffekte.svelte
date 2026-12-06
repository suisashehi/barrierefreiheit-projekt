<!--
  Schaltet die globalen Licht-Effekte ein (bewegung.js, lichtEffekte):
  Lichtkegel in dunklen Feldern, Feder-Magnet bei wichtigen Tasten, Licht-Welle beim Drücken.
  Alles Deko, alles nur mit transform und opacity. Ohne Bewegung passiert nichts.
-->
<script>
	import { lichtEffekte } from './bewegung.js';

	$effect(() => lichtEffekte());
</script>
