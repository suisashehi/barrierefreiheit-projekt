<!--
  Die Werkzeugleiste. Gelb wie das Blindenleitsystem am Bahnsteig.
  Sie liegt im DOM nach der Seite. So kommt man mit Tab zuerst zum Kino und erst am Ende zum Labor.
  view-transition-name: Beim Seitenwechsel bleibt die Leiste stehen, nur das Kino blendet über.
-->
<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { labor } from './labor.svelte.js';
	import Punkte from './Punkte.svelte';
	import Symbol from '#lib/kino/Symbol.svelte';
	// Dasselbe Cockpit wie auf der Startseite: Die Einstellungen gelten auf allen Seiten.
	import Cockpit from '#lib/zugang/Cockpit.svelte';

	// "Start" führt zurück zur Hauptseite. Sonst käme man von Vorher nur mit dem Zurück-Knopf dorthin.
	const versionen = [
		{ pfad: '/', text: 'Start' },
		{ pfad: '/vorher', text: 'Vorher' },
		{ pfad: '/nachher', text: 'Nachher' }
	];

	const sichten = [
		['normal', 'Normal'],
		['protanopie', 'Rot-Schwäche (Protanopie)'],
		['deuteranopie', 'Grün-Schwäche (Deuteranopie)'],
		['tritanopie', 'Blau-Gelb-Schwäche (Tritanopie)'],
		['achromatopsie', 'Keine Farben (Achromatopsie)'],
		['unscharf', 'Verschwommen'],
		['katarakt', 'Grauer Star (Katarakt)'],
		['tunnel', 'Tunnelblick (Glaukom)']
	];

	// Schalter mit aria-pressed: Der Screenreader sagt "ausgewählt" oder "nicht ausgewählt".
	const schalter = [
		{ feld: 'nurTastatur', text: 'Tastatur', symbol: 'tastatur' },
		{ feld: 'tabPfad', text: 'Tab-Weg', symbol: 'pfad' },
		{ feld: 'hinweise', text: 'Hinweise', symbol: 'hinweis' },
		{ feld: 'vorhang', text: 'Vorhang', symbol: 'vorhang' }
	];

	// Am Handy ist die Leiste eingeklappt, sonst nimmt sie den halben Bildschirm.
	let werkzeugeOffen = $state(false);

	// Platz, den die Leiste unten braucht (Höhe + Abstand zum Rand). Panel und Bühne richten sich danach.
	let hoehe = $state(60);
	$effect(() => {
		labor.dockHoehe = hoehe + 14;
		// Der Browser scrollt ein fokussiertes Element dann so weit hoch, dass die Leiste es nicht verdeckt.
		document.documentElement.style.scrollPaddingBottom = `${hoehe + 40}px`;
		// Platz unten für die Vorlese-Leiste, damit sie nicht auf der Labor-Leiste liegt
		document.documentElement.style.setProperty('--unten-frei', `${hoehe + 14}px`);
		return () => {
			document.documentElement.style.removeProperty('scroll-padding-bottom');
			document.documentElement.style.removeProperty('--unten-frei');
		};
	});

	function panelUmschalten(art) {
		labor.panel = labor.panel === art ? null : art;
	}

	const punkte = $derived(labor.bericht?.punkte);
	const stufe = $derived(
		punkte === undefined ? '' : punkte >= 90 ? 'gut' : punkte >= 50 ? 'mittel' : 'schlecht'
	);
</script>

<section class="dock" aria-labelledby="dock-titel" bind:clientHeight={hoehe}>
	<div class="leiste">
		<h2 id="dock-titel" class="flex items-center gap-2 font-display text-2xl font-extrabold">
			<span class="leitplatte size-6 rounded-md" aria-hidden="true"></span>
			Labor
		</h2>

		<button
			type="button"
			class="schalter nur-handy"
			aria-expanded={werkzeugeOffen}
			aria-controls="dock-werkzeuge"
			onclick={() => (werkzeugeOffen = !werkzeugeOffen)}
		>
			Werkzeuge
		</button>

		<div
			id="dock-werkzeuge"
			class="{werkzeugeOffen
				? 'flex'
				: 'hidden'} w-full flex-wrap items-center gap-x-2.5 gap-y-2 lg:flex lg:w-auto"
		>
			<nav aria-label="Seiten im Labor">
				<ul class="flex rounded-full bg-nacht/10 p-1">
					{#each versionen as v (v.pfad)}
						<li>
							<a
								href={resolve(v.pfad)}
								data-sveltekit-reset="false"
								class="block rounded-full px-3 py-1.5 font-bold aria-[current=page]:bg-nacht aria-[current=page]:text-white"
								aria-current={page.url.pathname === v.pfad ? 'page' : undefined}
							>
								{v.text}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<div class="flex items-center gap-2">
				<label for="sicht" class="flex items-center gap-1.5 font-bold">
					<Symbol name="auge" class="size-5" />
					Sehen
				</label>
				<select
					id="sicht"
					bind:value={labor.sicht}
					class="max-w-[7.5rem] rounded-full border-2 border-nacht bg-white px-3 py-1.5 font-bold text-nacht"
				>
					{#each sichten as [wert, text] (wert)}
						<option value={wert}>{text}</option>
					{/each}
				</select>
			</div>

			<div class="flex flex-wrap gap-1.5">
				{#each schalter as s (s.feld)}
					<button
						type="button"
						class="schalter"
						aria-pressed={labor[s.feld]}
						onclick={() => (labor[s.feld] = !labor[s.feld])}
					>
						<Symbol name={s.symbol} class="size-5" />
						{s.text}
					</button>
				{/each}
			</div>
		</div>

		<div class="ml-auto flex items-center gap-1.5">
			<Cockpit kompakt />
			<button
				type="button"
				class="schalter"
				aria-expanded={labor.panel === 'leser'}
				aria-controls="labor-panel"
				onclick={() => panelUmschalten('leser')}
			>
				<Symbol name="lautsprecher" class="size-5" />
				Screenreader
			</button>
			<button
				type="button"
				class="flex items-center gap-2.5 rounded-full bg-nacht py-1 pr-1.5 pl-4 font-bold text-white"
				aria-expanded={labor.panel === 'bericht'}
				aria-controls="labor-panel"
				onclick={() => panelUmschalten('bericht')}
			>
				Prüfbericht
				<span class="sr-only">{punkte ?? ''} von 100 Punkten, {stufe}</span>
				<span class="rounded-full bg-leit text-nacht" aria-hidden="true">
					<Punkte wert={punkte} groesse={38} />
				</span>
			</button>
		</div>
	</div>
</section>

<style>
	.dock {
		position: fixed;
		left: 50%;
		bottom: 0.9rem;
		z-index: 50;
		width: min(calc(100vw - 1.5rem), 1400px);
		transform: translateX(-50%);
		view-transition-name: labor-dock;
	}

	.leiste {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.45rem;
		padding: 0.5rem 0.55rem 0.5rem 0.9rem;
		border-radius: 26px;
		background: var(--color-leit);
		color: var(--color-nacht);
		font-size: 0.88rem;
		box-shadow:
			0 0 0 2px var(--color-nacht),
			0 24px 60px rgb(0 0 0 / 0.55),
			0 0 80px rgb(255 210 31 / 0.15);
	}

	/* Muster wie die Noppenplatten am Boden, nur aus CSS */
	.leitplatte {
		background-color: var(--color-nacht);
		background-image: radial-gradient(circle, var(--color-leit) 1.6px, transparent 2px);
		background-size: 6px 6px;
	}

	.schalter {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 38px;
		padding: 0.3rem 0.6rem;
		border-radius: 999px;
		border: 2px solid var(--color-nacht);
		font-weight: 700;
		background: rgb(255 255 255 / 0.55);
	}
	.schalter:hover {
		background: #fff;
	}
	.schalter[aria-pressed='true'],
	.schalter[aria-expanded='true'] {
		background: var(--color-nacht);
		color: var(--color-leit);
	}

	/* Die Taste "Werkzeuge" gibt es nur auf kleinen Bildschirmen */
	@media (min-width: 1024px) {
		.nur-handy {
			display: none;
		}
	}

	/* Auf Gelb ist unser gelber Fokus-Ring unsichtbar. Hier ist er dunkel. */
	.dock :global(:focus-visible) {
		outline-color: var(--color-nacht);
		box-shadow: 0 0 0 2px #fff;
	}
</style>
