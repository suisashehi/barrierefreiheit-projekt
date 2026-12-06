<!--
  VORHER: So sehen viele echte Websites aus. Sieht gut aus, aber:
  - kein <header>, kein <nav>: nur <div>
  - Logo ist ein Bild mit Text, ohne alt
  - Menüpunkte sind <span> mit onclick: mit Tab nicht erreichbar
  - Menütext hat zu wenig Kontrast

  Svelte erkennt viele dieser Fehler schon beim Kompilieren und warnt im Terminal.
  Hier schalten wir die Warnungen mit "svelte-ignore" ab, weil die Fehler Absicht sind.
-->
<script>
	const punkte = [
		{ ziel: 'programm', text: 'Programm' },
		{ ziel: 'sitzplatz', text: 'Sitzplatz' },
		{ ziel: 'kasse', text: 'Kasse' }
	];

	function springe(id) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<div class="absolute inset-x-0 top-0 z-20">
	<div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
		<!-- svelte-ignore a11y_missing_attribute -->
		<img src="/bilder/logo-lumi.svg" class="h-10" data-hinweis="logo" />

		<div
			class="flex gap-1 rounded-full border border-white/10 bg-kino-1/60 p-1.5 text-[13px] text-white/40 backdrop-blur"
			data-hinweis="menue"
		>
			{#each punkte as punkt (punkt.ziel)}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<span
					class="cursor-pointer rounded-full px-4 py-2 hover:text-white"
					onclick={() => springe(punkt.ziel)}
				>
					{punkt.text}
				</span>
			{/each}
		</div>
	</div>
</div>
