<!--
  VORHER: Das Kino so, wie viele Seiten im echten Web gebaut sind.
  Alles funktioniert mit der Maus. Für viele Menschen funktioniert aber fast nichts.
-->
<script>
	import Kopf from '#lib/kino/vorher/Kopf.svelte';
	import Start from '#lib/kino/vorher/Start.svelte';
	import Programm from '#lib/kino/vorher/Programm.svelte';
	import Sitzplan from '#lib/kino/vorher/Sitzplan.svelte';
	import Kasse from '#lib/kino/vorher/Kasse.svelte';
	import Fuss from '#lib/kino/vorher/Fuss.svelte';
	import CookieBanner from '#lib/kino/vorher/CookieBanner.svelte';

	let vorstellung = $state({ filmId: 'nachtzug', zeit: '20:15' });
	let plaetze = $state([]);

	function waehle(filmId, zeit) {
		vorstellung = { filmId, zeit };
		plaetze = [];
	}
</script>

<!-- Titel "Home": Mit 10 offenen Tabs weiß niemand, welcher Tab das Kino ist. -->
<svelte:head>
	<title>Home</title>
</svelte:head>

<div class="vorher">
	<div class="relative">
		<Kopf />
		<Start />
	</div>
	<Programm {vorstellung} onwaehle={waehle} />
	<Sitzplan {vorstellung} bind:plaetze />
	<Kasse {vorstellung} bind:plaetze />
	<Fuss />
	<CookieBanner />
</div>

<style>
	/* Der häufigste Fehler mit Tastatur: Fokus-Rahmen "weil er hässlich ist" einfach entfernen. */
	.vorher :global(*:focus) {
		outline: none;
		box-shadow: none;
	}
</style>
