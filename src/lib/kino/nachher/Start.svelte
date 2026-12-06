<!--
  NACHHER: Startbereich mit dem einzigen <h1> der Seite.
  Das Panorama im Hintergrund ist reine Stimmung, darum alt="" (der Screenreader überspringt es).
-->
<script>
	import Leuchttafel from '../Leuchttafel.svelte';
	import Lichtkegel from '../Lichtkegel.svelte';
</script>

<section aria-labelledby="seitentitel" class="relative isolate overflow-hidden pt-24">
	<img
		src="/bilder/held-nachtzug.svg"
		alt=""
		class="absolute inset-0 -z-20 h-full w-full object-cover"
		width="2400"
		height="1000"
	/>
	<!-- Verlauf über dem Bild: Der Text bleibt immer gut lesbar. -->
	<div
		class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_11_22/0.92)_0%,rgb(7_11_22/0.55)_55%,rgb(7_11_22/0.25)_100%)]"
		aria-hidden="true"
	></div>
	<div
		class="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(transparent,var(--color-kino-0))]"
		aria-hidden="true"
	></div>
	<Lichtkegel />

	<div
		class="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:pt-20 lg:pb-32"
	>
		<div>
			<p class="text-lg font-bold text-birne">Heute, Freitag, 4. Dezember</p>
			<h1
				id="seitentitel"
				class="mt-3 font-display text-7xl leading-[0.84] font-extrabold wrap-anywhere sm:text-8xl xl:text-[clamp(4.5rem,9.5vw,8.5rem)]"
			>
				Diese Woche im Kino Lumi
			</h1>
			<p class="mt-7 max-w-md text-xl text-leise">
				Vier Filme, ein Saal, 60 Plätze. Buchen geht mit Maus, Tastatur oder Screenreader.
			</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<a
					href="#programm"
					class="rounded-full bg-birne px-7 py-3.5 text-lg font-bold text-kino-0 shadow-[0_0_50px_rgb(255_194_75/0.35)] transition-colors hover:bg-licht"
				>
					Tickets für heute
				</a>
				<a
					href="#barrierefrei"
					class="rounded-full border-2 border-licht/40 px-7 py-3.5 text-lg font-bold transition-colors hover:border-licht"
				>
					Barrierefrei ins Kino
				</a>
			</div>
		</div>

		<div data-loesung="tafel">
			<Leuchttafel
				barrierefrei
				zeilen={['Heute in Saal 1', 'Nachtzug nach Durrës', '17:30   20:15']}
				satz="Heute in Saal 1: Nachtzug nach Durrës um 17:30 und um 20:15 Uhr."
			/>
		</div>
	</div>

	<!-- Das Angebot ist echter Text, kein Bild. Man kann ihn vergrößern und vorlesen lassen. -->
	<div class="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
		<p
			class="flex flex-wrap items-baseline gap-x-5 gap-y-1 rounded-2xl border border-birne/30 bg-kino-1/85 px-6 py-4 backdrop-blur"
			data-loesung="angebot"
		>
			<strong class="font-display text-3xl text-birne">Dienstag ist Kinotag</strong>
			<span class="text-lg">2 Tickets zum Preis von 1, online und an der Kasse.</span>
		</p>
	</div>
</section>
