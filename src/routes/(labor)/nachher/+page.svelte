<!--
  NACHHER: dasselbe Kino, aber barrierefrei nach WCAG 2.2, Stufe AA.
  Gleiches Design wie vorher. Barrierefreiheit heißt nicht "langweilig".
-->
<script>
	import CookieHinweis from '#lib/kino/nachher/CookieHinweis.svelte';
	import Kopf from '#lib/kino/nachher/Kopf.svelte';
	import Start from '#lib/kino/nachher/Start.svelte';
	import Programm from '#lib/kino/nachher/Programm.svelte';
	import Sitzplan from '#lib/kino/nachher/Sitzplan.svelte';
	import Kasse from '#lib/kino/nachher/Kasse.svelte';
	import Barrierefrei from '#lib/kino/nachher/Barrierefrei.svelte';
	import Fuss from '#lib/kino/nachher/Fuss.svelte';

	// Die Buchung gehört der ganzen Seite: Programm, Sitzplan und Kasse lesen sie.
	let vorstellung = $state({ filmId: 'nachtzug', zeit: '20:15' });
	let plaetze = $state([]);

	function waehle(filmId, zeit) {
		vorstellung = { filmId, zeit };
		plaetze = []; // neue Vorstellung, neuer Sitzplan
	}
</script>

<svelte:head>
	<title>Kino Lumi: Programm und Tickets</title>
</svelte:head>

<div class="nachher">
	<!-- Sprunglink: unsichtbar, bis er mit Tab den Fokus bekommt (WCAG 2.4.1) -->
	<a
		href="#inhalt"
		class="sr-only rounded-full bg-birne px-6 py-3 font-bold text-kino-0 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
	>
		Zum Inhalt springen
	</a>

	<CookieHinweis />

	<div class="relative">
		<Kopf />

		<!-- tabindex="-1": So kann der Sprunglink den Fokus wirklich hierher setzen. -->
		<main id="inhalt" tabindex="-1">
			<Start />
			<Programm {vorstellung} onwaehle={waehle} />
			<Sitzplan {vorstellung} bind:plaetze />
			<Kasse {vorstellung} bind:plaetze />
			<Barrierefrei />
		</main>
	</div>

	<Fuss />
</div>

<style>
	/* Der Rahmen um <main> nach dem Sprunglink wäre riesig und bringt nichts. */
	main:focus {
		outline: none;
		box-shadow: none;
	}
</style>
