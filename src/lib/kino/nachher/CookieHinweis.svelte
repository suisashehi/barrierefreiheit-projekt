<!--
  NACHHER: fairer Cookie-Hinweis.
  - steht oben im normalen Textfluss und verdeckt nichts
  - "erlauben" und "ablehnen" sind gleich groß und gleich auffällig
  - nach der Wahl springt der Fokus zur Bestätigung, damit der Screenreader sie vorliest
-->
<script>
	import { tick } from 'svelte';

	let wahl = $state(null);
	let ausgeblendet = $state(false);
	let bestaetigung = $state();

	async function entscheide(erlaubt) {
		wahl = erlaubt ? 'erlaubt' : 'abgelehnt';
		await tick();
		bestaetigung?.focus();
	}

	async function ausblenden() {
		ausgeblendet = true;
		await tick();
		// Die Taste ist jetzt weg. Damit der Fokus nicht verloren geht, setzen wir ihn auf den Inhalt.
		document.getElementById('inhalt')?.focus();
	}
</script>

{#if !ausgeblendet}
	<section
		aria-label="Cookie-Hinweis"
		class="border-b border-white/10 bg-kino-2"
		data-loesung="cookie"
	>
		<div
			class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-5 sm:px-8"
		>
			{#if !wahl}
				<div class="max-w-2xl">
					<h2 class="text-lg font-bold">Cookies im Kino Lumi</h2>
					<p class="text-licht/90">
						Ein paar Cookies brauchen wir, damit die Buchung funktioniert. Mit deiner Erlaubnis
						zählen wir auch, wie viele Menschen die Seite besuchen.
					</p>
				</div>
				<div class="flex flex-wrap gap-3">
					<button type="button" class="knopf" onclick={() => entscheide(true)}>
						Statistik erlauben
					</button>
					<button type="button" class="knopf" onclick={() => entscheide(false)}>
						Statistik ablehnen
					</button>
				</div>
			{:else}
				<p bind:this={bestaetigung} tabindex="-1" class="max-w-2xl">
					Du hast die Statistik-Cookies {wahl}. Nötige Cookies nutzen wir weiter.
				</p>
				<button type="button" class="knopf" onclick={ausblenden}>Hinweis ausblenden</button>
			{/if}
		</div>
	</section>
{/if}

<style>
	/* Beide Tasten sehen gleich aus. Keine Wahl wird "versteckt". */
	.knopf {
		min-height: 46px;
		padding: 0.55rem 1.3rem;
		border-radius: 999px;
		border: 2px solid var(--color-leise);
		font-weight: 700;
		color: var(--color-licht);
	}
	.knopf:hover {
		border-color: var(--color-licht);
		background: var(--color-kino-3);
	}
</style>
