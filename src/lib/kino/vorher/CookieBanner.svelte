<!--
  VORHER: Cookie-Banner mit Dark Pattern.
  - überdeckt die Seite unten
  - "Alle akzeptieren" groß und rot, "Ablehnen" gibt es gar nicht
  - tabindex="1": springt beim ersten Tab nach vorne, egal wo man ist
  - das "x" ist winzig und nur mit der Maus klickbar
-->
<script>
	import { labor } from '#lib/labor/labor.svelte.js';

	let offen = $state(true);
</script>

{#if offen}
	<div
		class="fixed inset-x-4 z-30 mx-auto max-w-3xl rounded-3xl bg-white p-7 pr-12 text-tinte shadow-[0_-12px_60px_rgb(0_0_0/0.6)]"
		style:bottom="{labor.dockHoehe + 16}px"
		data-hinweis="cookie"
	>
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<div
			class="absolute top-2 right-3 cursor-pointer text-xs text-gray-300"
			onclick={() => (offen = false)}
		>
			✕
		</div>
		<p class="text-sm text-gray-400">
			Wir und unsere 847 Partner verwenden Cookies, um dir das beste Erlebnis zu bieten. Mit "Alle
			akzeptieren" stimmst du der Verarbeitung deiner Daten zu.
		</p>
		<div class="mt-4 flex items-center gap-5">
			<!-- svelte-ignore a11y_positive_tabindex -->
			<button
				tabindex="1"
				class="rounded-full bg-samt px-7 py-3 font-bold text-white"
				onclick={() => (offen = false)}
			>
				Alle akzeptieren
			</button>
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<span class="cursor-pointer text-xs text-gray-300 underline" onclick={() => (offen = false)}>
				Einstellungen
			</span>
		</div>
	</div>
{/if}
