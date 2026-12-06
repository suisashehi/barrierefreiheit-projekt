<!--
  NACHHER: Kopfbereich mit echter Navigation.
  <header> und <nav> sind Landmarks. Screenreader können direkt dorthin springen.
  Bewusst nicht "sticky": Ein fester Kopf kann den Fokus verdecken (WCAG 2.4.11).
-->
<script>
	import { resolve } from '$app/paths';

	let menueOffen = $state(false);

	const links = [
		{ ziel: '#programm', text: 'Programm' },
		{ ziel: '#sitzplatz', text: 'Sitzplatz' },
		{ ziel: '#kasse', text: 'Kasse' },
		{ ziel: '#barrierefrei', text: 'Barrierefrei' }
	];
</script>

<!-- Der Kopf liegt über dem Bild vom Startbereich (absolute), bleibt aber im normalen DOM-Ablauf vorne. -->
<header class="absolute inset-x-0 top-0 z-20">
	<div
		class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8"
	>
		<!-- Das Logo-Symbol ist nur Deko (aria-hidden). Der Name ist echter Text. -->
		<a href={resolve('/nachher')} class="flex items-center gap-3 rounded-full" data-loesung="logo">
			<svg aria-hidden="true" viewBox="0 0 48 48" class="size-10">
				<circle cx="24" cy="24" r="17" fill="none" stroke="#ffc24b" stroke-width="2.5" />
				{#each { length: 10 }, i (i)}
					<circle
						cx={24 + 21 * Math.cos((i * Math.PI) / 5)}
						cy={24 + 21 * Math.sin((i * Math.PI) / 5)}
						r="2.4"
						fill="#ffc24b"
					/>
				{/each}
				<path d="M19 15v18h11" fill="none" stroke="#f4f1ea" stroke-width="4" />
			</svg>
			<span class="font-display text-3xl font-extrabold tracking-wide">Kino Lumi</span>
		</a>

		<nav aria-label="Hauptmenü" data-loesung="menue">
			<!-- Am Handy: Menü auf- und zuklappen. aria-expanded sagt dem Screenreader, ob es offen ist. -->
			<button
				type="button"
				class="rounded-full border-2 border-licht/40 px-5 py-2 font-bold md:hidden"
				aria-expanded={menueOffen}
				aria-controls="hauptmenue"
				onclick={() => (menueOffen = !menueOffen)}
			>
				Menü
			</button>
			<ul
				id="hauptmenue"
				class="{menueOffen
					? 'flex'
					: 'hidden'} mt-3 flex-col gap-1 rounded-2xl border border-white/10 bg-kino-1/80 p-1.5 backdrop-blur md:mt-0 md:flex md:flex-row md:rounded-full"
			>
				{#each links as link (link.ziel)}
					<li>
						<a
							href={link.ziel}
							class="block rounded-full px-4 py-2 font-bold transition-colors hover:bg-kino-3"
							onclick={() => (menueOffen = false)}
						>
							{link.text}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>
