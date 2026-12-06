<!--
  Die Bühne: Hier läuft die Kino-Seite (Vorher oder Nachher).
  Sie prüft die Seite automatisch neu, sobald sich etwas im DOM ändert,
  und legt die Werkzeuge (Filter, Tab-Pfad, Hinweise) darüber.
-->
<script>
	import { labor } from './labor.svelte.js';
	import { pruefen } from './regeln.js';
	import Sehfilter from './Sehfilter.svelte';
	import TabPfad from './TabPfad.svelte';
	import Hinweise from './Hinweise.svelte';
	import Markierung from './Markierung.svelte';
	import Vorhang from './Vorhang.svelte';

	let { children } = $props();

	let buehne = $state();
	let inhalt = $state();

	// CSS-Filter für die Sehsimulation. Die url(#...) Filter stehen in Sehfilter.svelte.
	const FILTER = {
		normal: 'none',
		protanopie: 'url(#sim-protanopie)',
		deuteranopie: 'url(#sim-deuteranopie)',
		tritanopie: 'url(#sim-tritanopie)',
		achromatopsie: 'url(#sim-achromatopsie)',
		unscharf: 'blur(3px)',
		katarakt: 'blur(1.6px) contrast(0.7) sepia(0.45) brightness(1.08)',
		tunnel: 'none'
	};

	function neuPruefen() {
		if (!inhalt) return;
		labor.bericht = pruefen(inhalt);
		labor.stand += 1;
	}
	labor.jetztPruefen = neuPruefen;

	$effect(() => {
		const el = inhalt;
		if (!el) return;

		let timer;
		const spaeter = (ms = 350) => {
			clearTimeout(timer);
			timer = setTimeout(neuPruefen, ms);
		};

		// Jede Änderung im DOM (neue Seite, Formularfehler, Svelte-HMR) startet den Prüfer neu.
		const beobachter = new MutationObserver((aenderungen) => {
			// Änderungen in [data-labor-ruhig] ignorieren, z. B. den Countdown, der jede Sekunde tickt.
			const egal = aenderungen.every((a) => {
				const ziel = a.target.nodeType === Node.ELEMENT_NODE ? a.target : a.target.parentElement;
				return ziel?.closest('[data-labor-ruhig]');
			});
			if (!egal) spaeter();
		});
		beobachter.observe(el, {
			subtree: true,
			childList: true,
			attributes: true,
			characterData: true
		});

		// Wenn sich die Größe ändert, müssen die Overlays neu rechnen.
		const groesse = new ResizeObserver(() => (labor.stand += 1));
		groesse.observe(el);

		// Erst prüfen, wenn die Schriften geladen sind. Sonst stimmen Größen und Positionen nicht.
		document.fonts?.ready.then(() => spaeter(150));

		return () => {
			beobachter.disconnect();
			groesse.disconnect();
			clearTimeout(timer);
		};
	});

	// Maus sperren: mousedown auf der Sperrfläche würde sonst den Fokus verschieben.
	function sperre(knoten) {
		const stopp = (e) => e.preventDefault();
		knoten.addEventListener('mousedown', stopp);
		return () => knoten.removeEventListener('mousedown', stopp);
	}
</script>

<div bind:this={buehne} class="relative bg-kino-0" style:padding-bottom="{labor.dockHoehe + 24}px">
	<div id="buehne-inhalt" bind:this={inhalt} style:filter={FILTER[labor.sicht]}>
		{@render children()}
	</div>

	{#if labor.tabPfad && buehne && inhalt}
		<TabPfad {buehne} {inhalt} />
	{/if}
	{#if labor.hinweise && buehne && inhalt}
		<Hinweise {buehne} {inhalt} />
	{/if}
</div>

<Sehfilter />
<Markierung />
<Vorhang />

{#if labor.nurTastatur}
	<div class="fixed inset-0 z-40 cursor-not-allowed" aria-hidden="true" {@attach sperre}>
		<p
			class="fixed top-4 left-1/2 -translate-x-1/2 rounded-full bg-leit px-5 py-2 text-center text-sm font-bold text-nacht shadow-lg"
		>
			Maus gesperrt. Benutze Tab, Shift + Tab, Enter, Leertaste und die Pfeiltasten.
		</p>
	</div>
{/if}
