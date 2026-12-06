<!--
  Startseite von Punkto, dem Studio für barrierefreies Web by Suisa Shehi.
  Vier Sprachen über die Adresse: / (Deutsch), /en (Englisch), /sq (Albanisch), /fr (Französisch).
  Aufbau: Sprunglinks, Kopf mit Sprachwahl und Cockpit, <main> mit allen Abschnitten, Fußzeile.
  Jeder Abschnitt ist ein Farbfeld (.feld-blau, .feld-papier, .feld-gelb, .feld-tusche).
-->
<script>
	import { page } from '$app/state';
	import { t, sprache, SPRACHEN, startseite } from '#lib/i18n';
	import { projekt } from '#lib/projekt.js';
	import Ansage from '#lib/zugang/Ansage.svelte';
	import AnfrageDialog from '#lib/start/AnfrageDialog.svelte';
	import Kopf from '#lib/start/Kopf.svelte';
	import Held from '#lib/start/Held.svelte';
	import Reparatur from '#lib/start/Reparatur.svelte';
	import Warum from '#lib/start/Warum.svelte';
	import Erleben from '#lib/start/Erleben.svelte';
	import KontrastChecker from '#lib/start/KontrastChecker.svelte';
	import Prinzipien from '#lib/start/Prinzipien.svelte';
	import Parcours from '#lib/start/Parcours.svelte';
	import Manifest from '#lib/start/Manifest.svelte';
	import Spielwiese from '#lib/start/Spielwiese.svelte';
	import Check from '#lib/start/Check.svelte';
	import Studio from '#lib/start/Studio.svelte';
	import Labor from '#lib/start/Labor.svelte';
	import Hoerbeispiel from '#lib/start/Hoerbeispiel.svelte';
	import Fragen from '#lib/start/Fragen.svelte';
	import Glossar from '#lib/start/Glossar.svelte';
	import Kontakt from '#lib/start/Kontakt.svelte';
	import Fuss from '#lib/start/Fuss.svelte';

	// Lesefortschritt oben: nur Deko (aria-hidden), bewegt sich über transform (GPU)
	let fortschritt = $state(0);
	let wartet = false;
	function scrollen() {
		if (wartet) return;
		wartet = true;
		requestAnimationFrame(() => {
			const max = document.documentElement.scrollHeight - innerHeight;
			fortschritt = max > 0 ? scrollY / max : 0;
			wartet = false;
		});
	}

	// Der Anfrage-Dialog wird von mehreren Tasten geöffnet (Kopf, Studio, Kontakt)
	let anfrage = $state();
	const anfragen = (e) => anfrage.oeffnen(e?.currentTarget);

	// Die Befehls-Palette (Strg K) kann die Anfrage auch öffnen
	$effect(() => {
		const oeffnen = () => anfrage?.oeffnen(document.activeElement);
		window.addEventListener('punkto:anfrage', oeffnen);
		return () => window.removeEventListener('punkto:anfrage', oeffnen);
	});
</script>

<svelte:head>
	<title>{t('meta.titel')}</title>
	<meta name="description" content={t('meta.beschreibung')} />
	<meta name="author" content={projekt.autor} />
	<meta property="og:title" content={t('meta.titel')} />
	<meta property="og:description" content={t('meta.beschreibung')} />
	<!-- Dieselbe Seite in den anderen Sprachen (für Suchmaschinen) -->
	{#each SPRACHEN as s (s.code)}
		<link rel="alternate" hreflang={s.code} href={startseite(s.code)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={startseite('de')} />
</svelte:head>

<svelte:window onscroll={scrollen} />

{#key sprache()}
	<div class="zugang" data-sprache={sprache()} data-pfad={page.url.pathname}>
		<!-- Sprunglinks: unsichtbar, bis man mit Tab hineinkommt (WCAG 2.4.1) -->
		<nav aria-label={t('sprunglinks.label')} class="sprunglinks feld-papier">
			<ul>
				<li><a href="#hauptinhalt">{t('sprunglinks.inhalt')}</a></li>
				<li><a href="#navigation">{t('sprunglinks.navigation')}</a></li>
				<li><a href="#kontakt">{t('sprunglinks.kontakt')}</a></li>
			</ul>
		</nav>

		<div class="deko fortschritt" aria-hidden="true" style:transform="scaleX({fortschritt})"></div>

		<Kopf />

		<main id="hauptinhalt" tabindex="-1">
			<Held onanfragen={anfragen} />
			<Reparatur />
			<Warum />
			<Erleben />
			<Parcours />
			<Manifest />
			<KontrastChecker />
			<Prinzipien />
			<Spielwiese />
			<Check />
			<Studio onanfragen={anfragen} />
			<Labor />
			<Hoerbeispiel />
			<Fragen />
			<Glossar />
			<Kontakt onanfragen={anfragen} />
		</main>

		<Fuss />
		<AnfrageDialog bind:this={anfrage} />
		<Ansage />
	</div>
{/key}

<style>
	:global(body:has(.zugang)) {
		background: var(--color-ultra);
	}
	:global(html:has(.zugang)) {
		/* Der Kopf klebt oben. So landen Sprungziele nicht darunter (WCAG 2.4.11). */
		scroll-padding-top: 7rem;
		background: var(--color-ultra);
	}
	main:focus {
		outline: none;
		box-shadow: none;
	}

	/* Die Sprunglinks liegen über dem klebenden Kopf (die Felder sind isoliert: darum hier der z-index) */
	.sprunglinks {
		position: relative;
		z-index: 60;
	}
	.sprunglinks ul {
		position: absolute;
		top: 0.75rem;
		left: 0.75rem;
		z-index: 60;
	}
	.sprunglinks a {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.sprunglinks a:focus {
		position: static;
		display: inline-block;
		width: auto;
		height: auto;
		clip-path: none;
		padding: 0.9rem 1.4rem;
		border-radius: var(--radius-pille);
		background: var(--color-tusche);
		color: #ffffff;
		font-weight: 800;
	}

	.fortschritt {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 70;
		height: 5px;
		background: var(--color-signal);
		box-shadow: 0 1px 0 var(--color-tusche);
		transform-origin: left;
	}
</style>
