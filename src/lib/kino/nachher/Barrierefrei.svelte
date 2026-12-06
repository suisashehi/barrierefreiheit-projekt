<!-- NACHHER: Infos für Besucherinnen und Besucher mit Behinderung. Barrierefreiheit hört nicht beim Code auf. -->
<script>
	import Symbol from '../Symbol.svelte';

	const angebote = [
		{
			symbol: 'rollstuhl',
			titel: 'Rollstuhlplätze',
			text: 'Reihe F, Platz 1 und 2, direkt am Eingang ohne Stufen. Daneben ist Platz für eine Begleitperson.'
		},
		{
			symbol: 'untertitel',
			titel: 'Untertitel',
			text: 'Vorstellungen "mit Untertiteln" zeigen auch Geräusche und Musik als Text. Für gehörlose und schwerhörige Menschen.'
		},
		{
			symbol: 'kopfhoerer',
			titel: 'Audiodeskription',
			text: 'Bei "mit Audiodeskription" beschreibt eine Stimme, was im Bild passiert. Du hörst sie über Kopfhörer.'
		},
		{
			symbol: 'ohr',
			titel: 'Induktionsschleife',
			text: 'Saal 1 hat eine Induktionsschleife. Der Ton kommt direkt ins Hörgerät.'
		},
		{
			symbol: 'pfote',
			titel: 'Assistenzhunde',
			text: 'Assistenzhunde sind im ganzen Kino willkommen, auch im Saal.'
		},
		{
			symbol: 'brief',
			titel: 'Hilfe beim Buchen',
			text: 'Klappt auf der Seite etwas nicht? Schreib an hilfe@kino-lumi.example und wir buchen für dich.'
		}
	];
</script>

<section id="barrierefrei" aria-labelledby="bf-titel" class="border-t border-white/10 bg-kino-1">
	<div class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
		<div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
			<div>
				<h2
					id="bf-titel"
					class="font-display text-6xl leading-[0.9] font-extrabold wrap-anywhere sm:text-7xl"
				>
					Barrierefrei ins Kino
				</h2>
				<p class="mt-5 max-w-sm text-lg text-leise">
					Kino ist für alle da. Barrierefreiheit hört nicht bei der Website auf. Das bieten wir im
					Haus an:
				</p>
			</div>

			<ul class="grid gap-x-10 gap-y-10 sm:grid-cols-2">
				{#each angebote as angebot (angebot.titel)}
					<li class="flex gap-5">
						<span
							class="grid size-14 shrink-0 place-items-center rounded-full border border-birne/40 bg-birne/10 text-birne"
						>
							<Symbol name={angebot.symbol} class="size-7" />
						</span>
						<div class="min-w-0">
							<h3 class="font-display text-3xl font-bold wrap-anywhere">
								{angebot.titel}
							</h3>
							<p class="mt-1 text-lg text-licht/90">{angebot.text}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
