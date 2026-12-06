<!--
  Kopf der Startseite: Logo, Navigation, Sprachwahl und das Barrierefreiheits-Cockpit.
  Am Handy klappt das Menü auf (Disclosure). Escape schließt es.
  Der Kopf klebt oben, aber nur solange er klein ist. Bei 400 % Zoom oder sehr großer Schrift
  würde er sonst ein Drittel des Bildschirms verdecken (WCAG 2.4.11). Dann scrollt er normal mit.
-->
<script>
	import { onMount } from 'svelte';
	import { t, sprache, startseite } from '#lib/i18n';
	import Cockpit from '#lib/zugang/Cockpit.svelte';
	import Logo from '#lib/zugang/Logo.svelte';
	import Sprachwahl from './Sprachwahl.svelte';

	const links = $derived(t('kopf.links'));

	let menueOffen = $state(false);
	let menueTaste;
	let kopfHoehe = $state(0);
	let fensterHoehe = $state(1000);
	const klebt = $derived(kopfHoehe < fensterHoehe * 0.2);

	// Beim Scrollen wird der Kopf etwas flacher (nur Abstände, keine Bewegung über den Bildschirm)
	let gescrollt = $state(false);

	/*
	  Abschnitts-Anzeige: Der Link zum Abschnitt, der gerade in der Mitte vom Bildschirm ist,
	  bekommt aria-current="true". Screenreader sagen dann "aktuell". Sichtbar: Linie unter dem Link.
	*/
	let aktuell = $state('');
	onMount(() => {
		const ziele = links.map(([ziel]) => document.querySelector(ziel)).filter(Boolean);
		const beobachter = new IntersectionObserver(
			(eintraege) => {
				for (const e of eintraege) if (e.isIntersecting) aktuell = `#${e.target.id}`;
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		ziele.forEach((z) => beobachter.observe(z));

		// Nach einem Sprachwechsel: Fokus zurück auf die gewählte Sprache, ohne zu scrollen
		try {
			if (sessionStorage.getItem('sprachwechsel')) {
				sessionStorage.removeItem('sprachwechsel');
				document
					.querySelector('.sprachwahl a[aria-current="true"]')
					?.focus({ preventScroll: true });
			}
		} catch {
			// nichts zu tun
		}
		// Neuaufbau fertig: Ab dem übernächsten Bild dürfen Überschriften wieder einblenden
		requestAnimationFrame(() =>
			requestAnimationFrame(() => document.documentElement.classList.remove('sprachwechsel'))
		);
		return () => beobachter.disconnect();
	});

	function taste(e) {
		if (e.key === 'Escape' && menueOffen) {
			menueOffen = false;
			menueTaste?.focus();
		}
	}
</script>

<svelte:window
	onkeydown={taste}
	bind:innerHeight={fensterHoehe}
	onscroll={() => (gescrollt = scrollY > 40)}
/>

<header
	bind:offsetHeight={kopfHoehe}
	class:gescrollt
	class="kopf feld-papier glas {klebt ? 'sticky top-0' : 'relative'} z-40"
>
	<div
		class="relative mx-auto flex max-w-[96rem] flex-wrap items-center gap-2 px-3 py-2.5 sm:px-6 xl:gap-x-4"
	>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- startseite() benutzt resolve() -->
		<a href={startseite(sprache())} class="logo mr-auto xl:mr-0" aria-label={t('kopf.startseite')}>
			<Logo groesse="2.5rem" />
			<span class="wortmarke" aria-hidden="true">punkto</span>
		</a>

		<!-- Am Handy klappt die Liste als Feld unter dem Kopf auf. Die Menü-Taste bleibt in der Navigation. -->
		<nav id="navigation" aria-label={t('kopf.hauptmenue')} tabindex="-1">
			<button
				bind:this={menueTaste}
				type="button"
				class="menue-taste"
				aria-expanded={menueOffen}
				aria-controls="hauptmenue"
				onclick={() => (menueOffen = !menueOffen)}
			>
				<!-- Drei Striche, offen ein X. Unter 480 px nur das Symbol, der Name bleibt für Screenreader. -->
				<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
					{#if menueOffen}
						<path d="M6 6l12 12M18 6 6 18" />
					{:else}
						<path d="M4 7h16M4 12h16M4 17h16" />
					{/if}
				</svg>
				<span class="max-sm:sr-only">{t('kopf.menue')}</span>
			</button>
			<!-- Sprungziele auf derselben Seite (#reparatur ...) brauchen kein resolve() -->
			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<ul id="hauptmenue" class="liste {menueOffen ? 'flex' : 'hidden'} xl:flex">
				{#each links as [ziel, text] (ziel)}
					<li>
						<a
							href={ziel}
							class="menue-link"
							aria-current={aktuell === ziel ? 'true' : undefined}
							onclick={() => (menueOffen = false)}
						>
							{text}
						</a>
					</li>
				{/each}
			</ul>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</nav>

		<div class="flex items-center gap-2 xl:ml-auto">
			<Sprachwahl />
			<Cockpit />
		</div>
	</div>
</header>

<style>
	/* Der Kopf: eine klare Leiste über die ganze Breite, unten eine feine Linie */
	.kopf {
		border-width: 0 0 1px;
		box-shadow: none;
	}
	.kopf.gescrollt {
		box-shadow: var(--schatten-1);
	}
	.kopf > div {
		transition: padding 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.gescrollt > div {
		padding-block: 0.35rem;
	}
	.menue-taste {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		min-width: 2.75rem;
		min-height: 2.75rem;
		padding: 0 0.95rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-text);
		font-weight: 700;
	}
	@media (max-width: 639px) {
		.menue-taste {
			padding: 0;
		}
	}
	/* Ab 1280 px steht das Menü in einer Zeile, die Taste braucht es dann nicht */
	@media (min-width: 1280px) {
		.menue-taste {
			display: none;
		}
	}
	.menue-taste svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-height: 2.9rem;
		padding: 0.15rem 0.6rem 0.15rem 0.2rem;
		border-radius: var(--radius-m);
	}
	.wortmarke {
		font-family: var(--font-plakat);
		font-weight: 800;
		font-size: 1.45rem;
		letter-spacing: -0.05em;
		line-height: 1;
	}
	/* Schmal (auch 400 % Zoom): nur das Zeichen, der Name steht im aria-label */
	@media (max-width: 639px) {
		.wortmarke {
			display: none;
		}
	}
	/* Menü-Links: Linie wächst von links beim Hover, bleibt beim aktuellen Abschnitt stehen */
	.menue-link {
		position: relative;
		display: block;
		padding: 0.65rem 0.9rem;
		border-radius: var(--radius-pille);
		font-weight: 750;
		transition: background-color 0.2s;
	}
	.menue-link::after {
		content: '';
		position: absolute;
		left: 0.9rem;
		right: 0.9rem;
		bottom: 0.35rem;
		height: 2px;
		border-radius: var(--radius-s);
		background: currentColor;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.menue-link:hover::after,
	.menue-link[aria-current='true']::after {
		transform: scaleX(1);
	}
	.menue-link[aria-current='true'] {
		background: var(--color-akzent-zart);
	}
	.liste {
		flex-direction: column;
		gap: 0.15rem;
	}
	@media (max-width: 1279px) {
		.liste {
			position: absolute;
			left: 0;
			right: 0;
			top: calc(100% + 0.5rem);
			padding: 0.6rem;
			border-radius: var(--radius-m);
			border: 1px solid var(--color-rand);
			background: var(--color-grund);
			box-shadow: var(--schatten-2);
		}
	}
	@media (min-width: 1280px) {
		.liste {
			flex-direction: row;
			flex-wrap: wrap;
		}
	}
	/* Sehr schmal: alles etwas enger, damit Logo, Menü, Sprachen und Cockpit in eine Zeile passen */
	@media (max-width: 639px) {
		.logo {
			padding: 0;
		}
		.kopf :global(.sprachwahl a) {
			min-width: 2rem;
			padding: 0 0.3rem;
		}
	}
</style>
