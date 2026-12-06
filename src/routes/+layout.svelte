<script>
	import './layout.css';
	import { onNavigate } from '$app/navigation';
	// Die Schriften liegen im Projekt (wie Google Fonts, aber ohne Anfrage an Google: DSGVO, schnell, offline).
	// Syne: Überschriften. Plus Jakarta Sans: Text und Bedienung. JetBrains Mono: Code, Zahlen, Kürzel.
	import '@fontsource-variable/syne';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	// Lese-Schrift im Cockpit (Atkinson Hyperlegible) und Legasthenie-Schrift (OpenDyslexic).
	// Der Browser lädt sie erst, wenn man sie einschaltet.
	import '@fontsource-variable/atkinson-hyperlegible-next';
	import '@fontsource-variable/atkinson-hyperlegible-mono';
	// Big Shoulders: nur im Kino-Labor
	import '@fontsource-variable/big-shoulders';
	import '@fontsource/opendyslexic/400.css';
	import '@fontsource/opendyslexic/700.css';
	import { page } from '$app/state';
	import Lichteffekte from '#lib/zugang/Lichteffekte.svelte';

	let { children } = $props();

	// Beim Sprachwechsel ohne Neuladen: lang auf <html> nachziehen (beim ersten Laden setzt es hooks.server.js)
	$effect(() => {
		document.documentElement.lang = ['en', 'sq', 'fr'].includes(page.params.lang)
			? page.params.lang
			: 'de';
	});

	// View Transitions API: Beim Wechsel zwischen zwei Seiten (Start, Vorher, Nachher) blendet die Seite weich über.
	// Nicht beim Sprachwechsel (gleiche Seite, nur andere Wörter: sofort und ruhig, ohne doppelten Text),
	// nicht bei "reduzierte Bewegung", nicht bei "Animationen aus" und nur, wenn der Browser es kann.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (document.documentElement.dataset.bewegung === 'aus') return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		if (navigation.from?.route.id === navigation.to?.route.id) return;

		return new Promise((fertig) => {
			document.startViewTransition(async () => {
				fertig();
				await navigation.complete;
			});
		});
	});
</script>

<Lichteffekte />
{@render children()}
