<!-- Prüfbericht: Punkte, verletzte Regeln und die betroffenen Elemente. -->
<script>
	import { labor, markiere } from './labor.svelte.js';
	import { beschreibe } from './zugang.js';
	import Punkte from './Punkte.svelte';

	const bericht = $derived(labor.bericht);
	const verletzt = $derived(bericht?.ergebnisse.filter((r) => !r.bestanden) ?? []);
	const bestanden = $derived(bericht?.ergebnisse.filter((r) => r.bestanden) ?? []);
	const stufe = $derived(
		!bericht ? null : bericht.punkte >= 90 ? 'gut' : bericht.punkte >= 50 ? 'mittel' : 'schlecht'
	);
	const STUFEN = {
		gut: { text: 'Gut', klasse: 'bg-mint text-kino-0' },
		mittel: { text: 'Mittel', klasse: 'bg-birne text-kino-0' },
		schlecht: { text: 'Schlecht', klasse: 'bg-rot text-kino-0' }
	};
</script>

{#if bericht}
	<div class="flex items-center gap-5">
		<Punkte wert={bericht.punkte} groesse={116} dunkel />
		<div>
			<p class="inline-block rounded-full px-3 py-0.5 text-sm font-bold {STUFEN[stufe].klasse}">
				{STUFEN[stufe].text}
			</p>
			<p class="mt-2">
				{#if verletzt.length}
					<strong>{verletzt.length} von {bericht.ergebnisse.length} Regeln</strong> sind verletzt.
				{:else}
					Alle {bericht.ergebnisse.length} Regeln sind bestanden.
				{/if}
			</p>
			<button
				type="button"
				class="mt-2 rounded-full border-2 border-leise px-3 py-1 text-sm font-bold hover:border-licht"
				onclick={() => labor.jetztPruefen()}
			>
				Jetzt neu prüfen
			</button>
		</div>
	</div>
	<p class="mt-3 text-sm text-leise">
		Der Bericht prüft sich bei jeder Änderung der Seite selbst neu.
	</p>

	{#if verletzt.length}
		<h3 class="mt-7 mb-3 font-display text-3xl font-bold">Verletzte Regeln</h3>
		<ul class="space-y-2">
			{#each verletzt as regel (regel.id)}
				<li>
					<details class="rounded-2xl border border-white/10 bg-kino-2/60 open:border-rot/60">
						<summary class="flex cursor-pointer items-start gap-3 px-4 py-3">
							<span
								class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-rot text-sm font-bold text-kino-0"
							>
								{regel.treffer.length}
							</span>
							<span class="flex-1">
								<span class="block font-bold">{regel.titel}</span>
								<span class="text-sm text-leise">WCAG {regel.wcag}, Stufe {regel.stufe}</span>
							</span>
						</summary>
						<div class="border-t border-white/10 px-4 py-3 text-[15px]">
							<p>{regel.warum}</p>
							<p class="mt-2"><strong class="text-birne">So geht es besser:</strong> {regel.fix}</p>
							<ul class="mt-3 space-y-1.5">
								{#each regel.treffer.slice(0, 12) as treffer, i (i)}
									{@const info = treffer.el ? beschreibe(treffer.el) : null}
									<li class="flex items-start gap-2 rounded-xl bg-kino-0/60 px-3 py-2 text-sm">
										<span class="flex-1">
											{#if info}<code class="font-mono text-[13px] text-leinwand">
													{info.tag}
												</code>{/if}
											<span class="block">{treffer.notiz}</span>
										</span>
										{#if treffer.el}
											<button
												type="button"
												class="shrink-0 rounded-full bg-leit px-3 py-0.5 font-bold text-nacht"
												onclick={() => markiere(treffer.el, `${regel.wcag}: ${treffer.notiz}`)}
											>
												Zeigen
											</button>
										{/if}
									</li>
								{/each}
							</ul>
							{#if regel.treffer.length > 12}
								<p class="mt-1 text-sm text-leise">und {regel.treffer.length - 12} weitere</p>
							{/if}
						</div>
					</details>
				</li>
			{/each}
		</ul>
	{/if}

	{#if bestanden.length}
		<details class="mt-6 rounded-2xl border border-white/10">
			<summary class="cursor-pointer px-4 py-3 font-bold">Bestanden ({bestanden.length})</summary>
			<ul class="space-y-1 border-t border-white/10 px-4 py-3 text-[15px]">
				{#each bestanden as regel (regel.id)}
					<li class="flex gap-2">
						<span class="font-bold text-mint" aria-hidden="true">✓</span>
						<span>{regel.titel} <span class="text-leise">(WCAG {regel.wcag})</span></span>
					</li>
				{/each}
			</ul>
		</details>
	{/if}

	<p class="mt-6 rounded-2xl border border-birne/30 bg-birne/10 px-4 py-3 text-sm">
		100 Punkte heißt nicht "barrierefrei". Automatische Tests finden nur einen Teil der Fehler. Ob
		ein Alt-Text Sinn macht oder ob man das Formular versteht, prüft nur ein Mensch: mit Tastatur,
		mit Screenreader und mit echten Nutzerinnen und Nutzern.
	</p>
{:else}
	<p>Die Seite wird geprüft …</p>
{/if}
