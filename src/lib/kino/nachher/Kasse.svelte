<!--
  NACHHER: Die Kasse.
  Formular-Regeln, die wir hier einhalten:
  - Jedes Feld hat ein sichtbares <label>. Pflicht ist normal, "freiwillig" steht dabei.
  - autocomplete: Browser und Passwort-Manager füllen Name und E-Mail selbst aus (WCAG 1.3.5).
  - Fehler erst beim Absenden zeigen, dann als Liste oben mit Links zu den Feldern.
  - Jedes Feld mit Fehler: aria-invalid="true" und aria-describedby zeigt auf den Fehlertext.
  - Keine Extras vorausgewählt, alle Kosten von Anfang an sichtbar.
  - Stornieren ist genau so leicht wie Buchen.
-->
<script>
	import { tick } from 'svelte';
	import { filmMitId } from '#lib/daten/filme.js';
	import { TICKET, SERVICE, SNACK, euro } from '#lib/daten/preise.js';

	let { vorstellung, plaetze = $bindable() } = $props();

	const leer = () => ({
		name: '',
		email: '',
		telefon: '',
		zahlung: '',
		snack: false,
		newsletter: false,
		agb: false
	});

	let daten = $state(leer());
	let fehler = $state({});
	let versucht = $state(false);
	let buchung = $state(null);
	let storniert = $state(false);

	let fehlerBox = $state();
	let bestaetigung = $state();
	let dialog = $state();

	const film = $derived(filmMitId(vorstellung.filmId));
	const anzahl = $derived(plaetze.length);
	const service = $derived(anzahl ? SERVICE : 0);
	const summe = $derived(anzahl * TICKET + service + (daten.snack ? SNACK : 0));
	const fehlerListe = $derived(Object.entries(fehler));

	// Welche Fehlermeldung zu welchem Feld gehört (für die Links in der Fehlerliste)
	const FELDER = {
		plaetze: 'sitzplatz',
		name: 'k-name',
		email: 'k-email',
		zahlung: 'k-zahlung-kasse',
		agb: 'k-agb'
	};

	function pruefe() {
		const f = {};
		if (!anzahl) f.plaetze = 'Wähle oben im Sitzplan mindestens einen Platz.';
		if (!daten.name.trim()) f.name = 'Gib deinen Namen ein.';
		if (!daten.email.trim()) f.email = 'Gib deine E-Mail-Adresse ein.';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(daten.email.trim())) {
			f.email = 'Die E-Mail-Adresse braucht ein @ und einen Punkt, zum Beispiel name@mail.al.';
		}
		if (!daten.zahlung) f.zahlung = 'Wähle, wie du bezahlen willst.';
		if (!daten.agb) f.agb = 'Bestätige die Geschäftsbedingungen.';
		return f;
	}

	// Nach dem ersten Absenden: Fehler verschwinden, sobald man sie behoben hat.
	// Neue Fehler zeigen wir aber erst beim nächsten Absenden. Sonst stört es beim Tippen.
	// (Nicht bei "blur" prüfen: Dann verschiebt sich das Layout mitten im Klick und der Klick geht daneben.)
	function nachpruefen() {
		if (!versucht) return;
		const jetzt = pruefe();
		fehler = Object.fromEntries(
			Object.keys(fehler)
				.filter((feld) => jetzt[feld])
				.map((feld) => [feld, jetzt[feld]])
		);
	}

	async function absenden(e) {
		e.preventDefault();
		versucht = true;
		fehler = pruefe();

		if (fehlerListe.length) {
			await tick();
			fehlerBox?.focus(); // Der Screenreader liest jetzt die Fehlerliste vor
			return;
		}

		buchung = {
			code: `LUMI-${Math.floor(1000 + Math.random() * 9000)}`,
			plaetze: [...plaetze],
			summe,
			titel: film.titel,
			zeit: vorstellung.zeit,
			email: daten.email.trim()
		};
		storniert = false;
		await tick();
		bestaetigung?.focus();
	}

	function zumFeld(e, feld) {
		e.preventDefault();
		const ziel =
			feld === 'plaetze'
				? document.querySelector('[role="grid"] button[tabindex="0"]')
				: document.getElementById(FELDER[feld]);
		ziel?.focus();
	}

	async function neueBuchung() {
		buchung = null;
		daten = leer();
		fehler = {};
		versucht = false;
		plaetze = [];
		await tick();
		document.getElementById('kasse-titel')?.focus();
	}

	// <dialog> gibt den Fokus beim Schließen zurück. Die Taste ist dann aber weg, also setzen wir ihn selbst.
	async function nachDialog() {
		await tick();
		bestaetigung?.focus();
	}

	const fehlerIds = (feld, ...weitere) =>
		[...weitere, fehler[feld] ? `k-${feld}-fehler` : null].filter(Boolean).join(' ') || undefined;
</script>

{#snippet strichcode()}
	<div class="strichcode" aria-hidden="true"></div>
{/snippet}

<section id="kasse" aria-labelledby="kasse-titel" class="mx-auto max-w-7xl px-5 py-24 sm:px-8">
	<h2
		id="kasse-titel"
		tabindex="-1"
		class="font-display text-6xl font-extrabold wrap-anywhere sm:text-7xl"
	>
		Kasse
	</h2>

	<div class="mt-12 grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
		{#if buchung}
			<div bind:this={bestaetigung} tabindex="-1" class="ticket gross" data-loesung="storno">
				{#if !storniert}
					<p class="stempel" aria-hidden="true">Gebucht</p>
					<h3 class="font-display text-5xl leading-none font-bold">
						Danke! Deine Buchung ist bestätigt.
					</h3>
					<p class="mt-4 text-lg">Buchungsnummer: <strong>{buchung.code}</strong></p>
					<p class="mt-1 text-lg">
						{buchung.titel}, heute um {buchung.zeit} Uhr, Plätze {buchung.plaetze.join(', ')}.
						Gesamt
						{euro(buchung.summe)}. Das Ticket kommt an {buchung.email}.
					</p>
					<div class="abriss" aria-hidden="true"></div>
					<div class="flex flex-wrap items-end justify-between gap-6">
						<div class="flex flex-wrap gap-3">
							<button type="button" class="knopf hell" onclick={() => dialog.showModal()}>
								Buchung stornieren
							</button>
							<button type="button" class="knopf hell" onclick={neueBuchung}>Neue Buchung</button>
						</div>
						{@render strichcode()}
					</div>
				{:else}
					<h3 class="font-display text-5xl leading-none font-bold">Deine Buchung ist storniert.</h3>
					<p class="mt-4 text-lg">
						Du bekommst {euro(buchung.summe)} zurück. Das dauert ein paar Tage.
					</p>
					<button type="button" class="knopf hell mt-6" onclick={neueBuchung}>Neue Buchung</button>
				{/if}
			</div>

			<!-- Natives <dialog> mit showModal(): Fokus im Dialog, Escape schließt, der Rest der Seite ist gesperrt. -->
			<dialog bind:this={dialog} aria-labelledby="storno-titel" onclose={nachDialog}>
				<h3 id="storno-titel" class="font-display text-4xl font-bold">
					Buchung wirklich stornieren?
				</h3>
				<p class="mt-2 text-lg">
					Du bekommst {euro(buchung.summe)} zurück. Die Plätze sind danach wieder frei.
				</p>
				<form method="dialog" class="mt-6 flex flex-wrap gap-3">
					<button class="knopf">Nein, Buchung behalten</button>
					<button class="knopf voll" onclick={() => (storniert = true)}>Ja, stornieren</button>
				</form>
			</dialog>
		{:else}
			<form novalidate onsubmit={absenden} aria-labelledby="kasse-titel" class="max-w-xl space-y-7">
				{#if fehlerListe.length}
					<div
						bind:this={fehlerBox}
						tabindex="-1"
						aria-labelledby="fehler-titel"
						class="rounded-2xl border-2 border-rot bg-rot/10 p-6"
						data-loesung="fehler"
					>
						<h3 id="fehler-titel" class="text-xl font-bold">
							Bitte prüfe {fehlerListe.length === 1
								? 'eine Angabe'
								: `${fehlerListe.length} Angaben`}
						</h3>
						<ul class="mt-2 list-disc space-y-1 pl-6">
							{#each fehlerListe as [feld, text] (feld)}
								<li>
									<a
										href="#{FELDER[feld]}"
										class="inline-block py-0.5 font-bold text-rot underline underline-offset-4"
										onclick={(e) => zumFeld(e, feld)}
									>
										{text}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/if}

				<p class="text-leise">Alle Felder sind Pflicht, außer es steht "freiwillig" dabei.</p>

				<div class="feld" data-loesung="platzhalter">
					<label for="k-name">Name</label>
					<input
						id="k-name"
						name="name"
						autocomplete="name"
						required
						bind:value={daten.name}
						oninput={nachpruefen}
						aria-invalid={fehler.name ? 'true' : undefined}
						aria-describedby={fehlerIds('name')}
					/>
					{#if fehler.name}
						<p id="k-name-fehler" class="fehler">
							<span class="sr-only">Fehler:</span>
							{fehler.name}
						</p>
					{/if}
				</div>

				<div class="feld">
					<label for="k-email">E-Mail-Adresse</label>
					<p id="k-email-hinweis" class="text-leise">Dorthin schicken wir dein Ticket.</p>
					<input
						id="k-email"
						name="email"
						type="email"
						autocomplete="email"
						spellcheck="false"
						required
						bind:value={daten.email}
						oninput={nachpruefen}
						aria-invalid={fehler.email ? 'true' : undefined}
						aria-describedby={fehlerIds('email', 'k-email-hinweis')}
					/>
					{#if fehler.email}
						<p id="k-email-fehler" class="fehler">
							<span class="sr-only">Fehler:</span>
							{fehler.email}
						</p>
					{/if}
				</div>

				<div class="feld">
					<label for="k-telefon">Telefon (freiwillig)</label>
					<input
						id="k-telefon"
						name="telefon"
						type="tel"
						autocomplete="tel"
						bind:value={daten.telefon}
					/>
				</div>

				<!-- Radiobuttons gehören in ein <fieldset>. Die <legend> ist die Frage dazu. -->
				<fieldset aria-describedby={fehlerIds('zahlung')}>
					<legend>Wie willst du bezahlen?</legend>
					{#if fehler.zahlung}
						<p id="k-zahlung-fehler" class="fehler">
							<span class="sr-only">Fehler:</span>
							{fehler.zahlung}
						</p>
					{/if}
					<label class="wahl">
						<input
							id="k-zahlung-kasse"
							type="radio"
							name="zahlung"
							value="kasse"
							bind:group={daten.zahlung}
							onchange={nachpruefen}
						/>
						An der Kinokasse bezahlen
					</label>
					<label class="wahl">
						<input
							type="radio"
							name="zahlung"
							value="online"
							bind:group={daten.zahlung}
							onchange={nachpruefen}
						/>
						Online bezahlen (Demo, es wird kein Geld abgebucht)
					</label>
				</fieldset>

				<fieldset data-loesung="vorauswahl">
					<legend>Extras (freiwillig)</legend>
					<label class="wahl">
						<input type="checkbox" bind:checked={daten.snack} />
						Snack-Paket mit Popcorn und Wasser, {euro(SNACK)}
					</label>
					<label class="wahl" data-loesung="scham">
						<input type="checkbox" bind:checked={daten.newsletter} />
						Newsletter mit dem Programm abonnieren
					</label>
				</fieldset>

				<div>
					<label class="wahl">
						<input
							id="k-agb"
							type="checkbox"
							required
							bind:checked={daten.agb}
							onchange={nachpruefen}
							aria-invalid={fehler.agb ? 'true' : undefined}
							aria-describedby={fehlerIds('agb')}
						/>
						Ich bin mit den Geschäftsbedingungen einverstanden.
					</label>
					{#if fehler.agb}
						<p id="k-agb-fehler" class="fehler">
							<span class="sr-only">Fehler:</span>
							{fehler.agb}
						</p>
					{/if}
				</div>

				<!-- Gesetzlich passend beschriftet: Man sieht, dass der Klick etwas kostet. -->
				<button type="submit" class="knopf voll text-xl" data-loesung="weiter">
					Jetzt kostenpflichtig buchen
				</button>
			</form>
		{/if}

		<!-- Die Übersicht sieht aus wie ein echtes Kinoticket. Alle Kosten stehen von Anfang an drauf. -->
		<aside
			aria-labelledby="uebersicht-titel"
			class="ticket lg:sticky lg:top-8"
			data-loesung="kosten"
		>
			<p class="font-bold text-samt">Kino Lumi, Saal 1</p>
			<h3 id="uebersicht-titel" class="font-display text-4xl leading-none font-bold">
				Deine Buchung
			</h3>
			<p class="mt-4 text-lg">
				<strong>{film.titel}</strong><br />
				Heute, {vorstellung.zeit} Uhr
			</p>
			<p class="mt-1">Plätze: {plaetze.length ? plaetze.join(', ') : 'noch keine'}</p>

			<div class="abriss" aria-hidden="true"></div>

			<dl class="grid grid-cols-[1fr_auto] gap-y-1.5">
				<dt>{anzahl} x Ticket zu {euro(TICKET)}</dt>
				<dd class="pl-4 text-right">{euro(anzahl * TICKET)}</dd>
				<dt>Servicegebühr</dt>
				<dd class="pl-4 text-right">{euro(service)}</dd>
				{#if daten.snack}
					<dt>Snack-Paket</dt>
					<dd class="pl-4 text-right">{euro(SNACK)}</dd>
				{/if}
				<dt class="mt-3 font-display text-3xl font-bold">Gesamt</dt>
				<dd class="mt-3 pl-4 text-right font-display text-3xl font-bold">{euro(summe)}</dd>
			</dl>
			<p class="mt-3 text-sm text-nebel">Alle Preise mit Steuern. Es kommen keine Kosten dazu.</p>
			{@render strichcode()}
		</aside>
	</div>
</section>

<style>
	.feld {
		display: grid;
		gap: 0.35rem;
	}
	.feld label,
	legend {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.feld input {
		background: var(--color-kino-2);
		color: var(--color-licht);
		border: 2px solid #7c87a8; /* 5:1 zum Hintergrund (WCAG 1.4.11) */
		border-radius: 0.75rem;
		padding: 0.7rem 0.9rem;
		font-size: 1.1rem;
		min-height: 52px;
	}
	/* Fehler: dicker roter Rand UND Text darunter. Nie nur Farbe. */
	.feld input[aria-invalid='true'] {
		border-color: var(--color-rot);
		border-width: 3px;
	}
	.fehler {
		position: relative;
		padding-left: 1.7rem;
		font-weight: 700;
		color: var(--color-rot);
	}
	.fehler::before {
		content: '!';
		position: absolute;
		left: 0;
		top: 0.12rem;
		width: 1.25rem;
		height: 1.25rem;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--color-rot);
		color: var(--color-kino-0);
		font-size: 0.8rem;
	}

	fieldset {
		display: grid;
		gap: 0.5rem;
	}
	legend {
		margin-bottom: 0.4rem;
	}
	.wahl {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 44px;
		cursor: pointer;
		font-size: 1.05rem;
	}
	.wahl input {
		width: 1.45rem;
		height: 1.45rem;
		flex-shrink: 0;
		accent-color: var(--color-birne);
	}

	.knopf {
		min-height: 52px;
		padding: 0.75rem 1.6rem;
		border-radius: 999px;
		border: 2px solid var(--color-leise);
		font-weight: 700;
		color: var(--color-licht);
		background: transparent;
	}
	.knopf:hover {
		border-color: var(--color-licht);
	}
	.voll {
		background: var(--color-birne);
		border-color: var(--color-birne);
		color: var(--color-kino-0);
		box-shadow: 0 0 50px rgb(255 194 75 / 0.3);
	}
	.voll:hover {
		background: var(--color-licht);
		border-color: var(--color-licht);
	}
	.hell {
		color: var(--color-tinte);
		border-color: var(--color-tinte);
	}
	.hell:hover {
		background: var(--color-tinte);
		color: var(--color-licht);
	}

	/* Das Ticket: Papier, Abrisslinie mit zwei Kerben, Strichcode */
	.ticket {
		position: relative;
		padding: 1.9rem;
		border-radius: 20px;
		background: var(--color-licht);
		color: var(--color-tinte);
		box-shadow: 0 40px 80px rgb(0 0 0 / 0.5);
	}
	.ticket.gross {
		padding: 2.4rem;
	}
	.abriss {
		position: relative;
		margin: 1.4rem -1.9rem;
		border-top: 2px dashed var(--color-linie);
	}
	.gross .abriss {
		margin: 1.6rem -2.4rem;
	}
	.abriss::before,
	.abriss::after {
		content: '';
		position: absolute;
		top: -15px;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--color-kino-0);
	}
	.abriss::before {
		left: -14px;
	}
	.abriss::after {
		right: -14px;
	}
	.strichcode {
		height: 46px;
		width: 190px;
		margin-top: 1.2rem;
		background: repeating-linear-gradient(
			90deg,
			var(--color-tinte) 0 2px,
			transparent 2px 4px,
			var(--color-tinte) 4px 7px,
			transparent 7px 9px,
			var(--color-tinte) 9px 10px,
			transparent 10px 14px
		);
	}
	/* Der Stempel sitzt auf dem Strichcode, wie bei einem echten Ticket */
	.stempel {
		position: absolute;
		bottom: 2.6rem;
		right: 2.2rem;
		z-index: 1;
		padding: 0.2rem 0.9rem;
		border: 4px solid var(--color-samt);
		border-radius: 10px;
		color: var(--color-samt);
		font-family: var(--font-display);
		font-size: 2rem;
		font-weight: 800;
		text-transform: uppercase;
		transform: rotate(8deg);
		opacity: 0.85;
	}

	dialog {
		margin: auto;
		max-width: 28rem;
		padding: 2rem;
		border-radius: 24px;
		border: 1px solid var(--color-kino-3);
		background: var(--color-kino-1);
		color: var(--color-licht);
	}
	dialog::backdrop {
		background: rgb(7 11 22 / 0.8);
		backdrop-filter: blur(4px);
	}
</style>
