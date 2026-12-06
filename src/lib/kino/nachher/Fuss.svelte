<!-- NACHHER: <footer> ist die Landmark "Fußzeile". Gestaltet wie der Abspann im Kino. -->
<script>
	import { resolve } from '$app/paths';
</script>

<footer class="border-t border-white/10 bg-kino-0">
	<div class="mx-auto max-w-3xl px-5 py-20 text-center">
		<p class="font-display text-5xl font-extrabold tracking-wide">Kino Lumi</p>
		<p class="mt-3 text-lg text-leise">Rruga e Kinemasë 4, Shkodër. Jeden Tag von 15 bis 23 Uhr.</p>

		<h2 class="sr-only">Hilfe</h2>
		<ul class="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-lg">
			<li>
				<a href="#kasse" class="inline-block py-1 underline underline-offset-4">
					Buchung stornieren
				</a>
			</li>
			<li>
				<a href="#barrierefrei" class="inline-block py-1 underline underline-offset-4">
					Barrierefrei ins Kino
				</a>
			</li>
			<li>
				<a href={resolve('/')} class="inline-block py-1 underline underline-offset-4">
					Über Punkto, das Studio hinter dieser Seite
				</a>
			</li>
		</ul>
		<p class="mt-10 text-sm text-leise">
			Ein Beispiel-Kino von Punkto, by Suisa Shehi. Kino Lumi und alle Filme sind erfunden.
		</p>
	</div>
</footer>
