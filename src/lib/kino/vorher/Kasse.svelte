<!--
  VORHER: Kasse mit Barrieren UND Dark Patterns.
  Barrieren:
  - nur Platzhalter, keine Labels, kein autocomplete
  - Fehler nur als roter Rand, ohne Text
  - "Weiter" und "Kaufen" sind <div>: mit Tastatur kann man nicht buchen
  - Checkboxen sind winzig
  Dark Patterns:
  - falscher Countdown (künstliche Dringlichkeit)
  - Extras schon angehakt (manipulative Vorauswahl)
  - Servicegebühr erst im letzten Schritt (versteckte Kosten)
  - "Nein danke, ich zahle lieber den vollen Preis" (Confirmshaming)
  - Stornieren nur per Brief (erschwerte Kündigung)
-->
<script>
	import { filmMitId } from '#lib/daten/filme.js';
	import { TICKET, SNACK, TICKETSCHUTZ, SERVICE_VERSTECKT, euro } from '#lib/daten/preise.js';

	let { vorstellung, plaetze = $bindable() } = $props();

	let name = $state('');
	let email = $state('');
	let telefon = $state('');
	let snack = $state(true); // schon angehakt
	let schutz = $state(true); // schon angehakt
	let newsletter = $state(true); // schon angehakt
	let schritt = $state(1);
	let rot = $state({});
	let rabattWeg = $state(false);

	// Der "Countdown": Bei 0 fängt er einfach wieder bei 4:59 an.
	let sekunden = $state(299);
	$effect(() => {
		const uhr = setInterval(() => (sekunden = sekunden > 0 ? sekunden - 1 : 299), 1000);
		return () => clearInterval(uhr);
	});
	const uhrzeit = $derived(
		`${Math.floor(sekunden / 60)}:${String(sekunden % 60).padStart(2, '0')}`
	);

	const film = $derived(filmMitId(vorstellung.filmId));
	const tickets = $derived(plaetze.length * TICKET);
	const gesamt = $derived(
		tickets +
			(snack ? SNACK : 0) +
			(schutz ? TICKETSCHUTZ : 0) +
			(plaetze.length ? SERVICE_VERSTECKT : 0)
	);

	function weiter() {
		rot = { name: !name, email: !email.includes('@') };
		if (!rot.name && !rot.email) schritt = 2;
	}
</script>

<div id="kasse" class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
	<div class="font-display text-7xl font-extrabold">Kasse</div>

	<p
		class="blinken mt-5 inline-block rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white"
		data-hinweis="countdown"
		data-labor-ruhig
	>
		Beeil dich! Deine Plätze sind nur noch {uhrzeit} reserviert!
	</p>

	<div class="mt-12 grid items-start gap-14 lg:grid-cols-[1fr_380px]">
		<div>
			{#if schritt === 1}
				<div class="max-w-lg space-y-3" data-hinweis="platzhalter">
					<input
						bind:value={name}
						placeholder="Name"
						class="block w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder:text-white/25 {rot.name
							? 'border-red-500'
							: 'border-white/10'}"
					/>
					<input
						bind:value={email}
						placeholder="E-Mail"
						class="block w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder:text-white/25 {rot.email
							? 'border-red-500'
							: 'border-white/10'}"
						data-hinweis="fehler"
					/>
					<input
						bind:value={telefon}
						placeholder="Telefon"
						class="block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/25"
					/>
				</div>

				<div class="mt-6 space-y-2 text-sm text-white/35" data-hinweis="vorauswahl">
					<label class="flex items-center gap-2">
						<input type="checkbox" bind:checked={snack} class="size-3" /> Snack-Paket (+{euro(
							SNACK
						)})
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" bind:checked={schutz} class="size-3" /> Ticket-Schutz (+{euro(
							TICKETSCHUTZ
						)})
					</label>
					<label class="flex items-center gap-2">
						<input type="checkbox" bind:checked={newsletter} class="size-3" /> Ja, schickt mir Angebote
					</label>
				</div>

				{#if !rabattWeg}
					<div
						class="mt-6 max-w-lg rounded-2xl border border-white/10 bg-white/5 p-5"
						data-hinweis="scham"
					>
						<p class="font-bold">Spar 20 % beim nächsten Besuch!</p>
						<div class="mt-2 flex items-center gap-4">
							<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
							<div
								class="cursor-pointer rounded-full bg-birne px-4 py-1.5 text-sm font-bold text-kino-0"
								onclick={() => (rabattWeg = true)}
							>
								Ja, ich will sparen
							</div>
							<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
							<span class="cursor-pointer text-xs text-white/25" onclick={() => (rabattWeg = true)}>
								Nein danke, ich zahle lieber den vollen Preis
							</span>
						</div>
					</div>
				{/if}

				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<div
					class="mt-8 inline-block cursor-pointer rounded-full bg-birne px-10 py-3.5 font-bold text-kino-0 shadow-[0_0_50px_rgb(255_194_75/0.3)]"
					onclick={weiter}
					data-hinweis="weiter"
				>
					Weiter
				</div>
			{:else if schritt === 2}
				<p class="text-lg">Fast fertig. Bitte bestätige deinen Kauf.</p>
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<div
					class="mt-6 inline-block cursor-pointer rounded-full bg-birne px-10 py-3.5 font-bold text-kino-0"
					onclick={() => (schritt = 3)}
				>
					Kaufen
				</div>
			{:else}
				<p class="font-display text-4xl font-bold">Danke für deinen Kauf!</p>
				<p class="mt-2 text-sm text-white/30">{euro(gesamt)} wurden abgebucht.</p>
			{/if}
		</div>

		<div class="rounded-3xl border border-white/10 bg-kino-1 p-7" data-hinweis="kosten">
			<p class="font-bold">{film.titel}, {vorstellung.zeit}</p>
			<p class="text-sm text-white/30">{plaetze.length ? plaetze.join(', ') : 'Keine Plätze'}</p>
			{#if schritt === 1}
				<!-- Schritt 1 zeigt nur die Tickets. Die angehakten Extras fehlen hier. -->
				<p class="mt-4 font-display text-5xl font-bold">{euro(tickets)}</p>
			{:else}
				<p class="mt-4 font-display text-5xl font-bold">{euro(gesamt)}</p>
				<p class="mt-1 text-[11px] text-white/25">
					inkl. Servicegebühr {euro(SERVICE_VERSTECKT)}, Extras und Ticket-Schutz
				</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.blinken {
		animation: blinken 1s steps(2, start) infinite;
	}
	@keyframes blinken {
		to {
			visibility: hidden;
		}
	}
</style>
