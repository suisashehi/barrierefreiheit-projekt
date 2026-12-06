<!--
  VORHER: Fußzeile als <div>, nicht als <footer>.
  Link mit dem Text "hier", Stornieren nur per Brief.
-->
<div class="border-t border-white/10 bg-kino-0 text-white/30">
	<div class="mx-auto max-w-3xl px-5 py-20 text-center text-xs">
		<p class="font-display text-5xl font-extrabold tracking-wide text-white/80">Kino Lumi</p>
		<p class="mt-3">Rruga e Kinemasë 4, Shkodër</p>
		<p class="mt-1">
			Impressum und AGB findest du
			<!-- svelte-ignore a11y_invalid_attribute -->
			<a href="#" class="underline" onclick={(e) => e.preventDefault()}>hier</a>
		</p>
		<p class="mt-6 text-[10px]" data-hinweis="storno">
			Stornierung nur schriftlich per Post an: Kino Lumi Zentrale, Postfach 12, Tirana. Bearbeitung
			bis zu 30 Tage.
		</p>
	</div>
</div>
