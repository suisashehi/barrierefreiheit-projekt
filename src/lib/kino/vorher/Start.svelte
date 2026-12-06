<!--
  VORHER: Startbereich.
  - Leuchttafel: jeder Buchstabe ein <span>, der Screenreader buchstabiert
  - Glühbirnen und Laufschrift bewegen sich ohne Ende
  - "Überschrift" ist ein großes <div>, kein <h1>
  - Das Angebot ist ein Bild mit Text, ohne alt
-->
<script>
	import Leuchttafel from '../Leuchttafel.svelte';
	import Lichtkegel from '../Lichtkegel.svelte';

	const ticker =
		'+++ Nur heute: Popcorn gratis* +++ Neu im Kino: Nachtzug nach Durrës +++ Jetzt Tickets sichern, bevor alles weg ist +++ ';
</script>

<div class="relative isolate overflow-hidden pt-24">
	<div
		class="absolute inset-0 -z-20 bg-[url(/bilder/held-nachtzug.svg)] bg-cover bg-center"
		aria-hidden="true"
	></div>
	<div
		class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_11_22/0.92)_0%,rgb(7_11_22/0.55)_55%,rgb(7_11_22/0.25)_100%)]"
	></div>
	<Lichtkegel />

	<div
		class="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:pt-20"
	>
		<div>
			<div class="font-display text-7xl leading-[0.84] font-extrabold sm:text-8xl xl:text-[8.5rem]">
				Diese Woche im Kino Lumi
			</div>
			<p class="mt-7 max-w-md text-xl text-white/35">Vier Filme, ein Saal, 60 Plätze.</p>
			<!-- svelte-ignore a11y_missing_attribute -->
			<img src="/bilder/angebot.svg" class="mt-8 w-full max-w-md" data-hinweis="angebot" />
		</div>

		<div data-hinweis="tafel">
			<Leuchttafel endlos zeilen={['Heute in Saal 1', 'Nachtzug nach Durrës', '17:30   20:15']} />
		</div>
	</div>

	<div
		class="overflow-hidden border-y border-white/10 bg-black/30 py-3 text-sm text-white/30"
		data-hinweis="ticker"
	>
		<p class="laufschrift whitespace-nowrap">{ticker.repeat(4)}</p>
	</div>
</div>

<style>
	.laufschrift {
		display: inline-block;
		animation: laufen 22s linear infinite;
	}
	@keyframes laufen {
		to {
			transform: translateX(-50%);
		}
	}
</style>
