<!--
  Befehls-Palette (Strg K oder Cmd K, auch über das Cockpit und die Kürzel-Übersicht).
  Ein Suchfeld mit Liste nach dem ARIA-Muster "Combobox mit Listbox" (W3C APG):
  - Der Fokus bleibt im Suchfeld. Pfeiltasten wählen, aria-activedescendant zeigt dem Screenreader die Wahl.
  - Enter führt aus, Escape schließt (natives <dialog>), danach geht der Fokus zurück.
  - Wie viele Befehle passen, hört man kurz nach dem Tippen (role="status").
  - Es gibt nur Befehle, die auf dieser Seite auch wirklich gehen (im Kino-Labor zum Beispiel kein "Gehe zu").
-->
<script>
	import { tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { t, sprache, SPRACHEN, startseite } from '#lib/i18n';
	import { einstellungen } from './einstellungen.svelte.js';

	// aktionen: dieselben Funktionen wie die Tastenkürzel (aus Cockpit.svelte). profil: Schnellprofil an oder aus.
	let { aktionen, profil } = $props();

	let fenster;
	let offen = $state(false);
	let suche = $state('');
	let aktivIndex = $state(0);
	let befehle = $state([]);
	let status = $state('');
	let vorher = null;

	const normal = (text) =>
		text
			.toLowerCase()
			.normalize('NFD')
			.replace(/\p{Diacritic}/gu, '');

	/** Alle Befehle, die es auf dieser Seite gibt. Wird beim Öffnen gebaut. */
	function sammeln() {
		const G = t('befehle.gruppen');
		const kuerzel = Object.fromEntries(t('kuerzel.liste'));
		const liste = [];
		const neu = (gruppe, id, text, tun, taste = '') => liste.push({ gruppe, id, text, tun, taste });

		// Gehe zu: nur Ziele, die es auf der Seite gibt
		for (const [ziel, text] of [
			...t('befehle.ziele').slice(0, 1),
			...t('kopf.links'),
			...t('befehle.ziele').slice(1)
		]) {
			if (document.querySelector(ziel)) neu(G.gehe, `gehe${ziel.slice(1)}`, text, () => gehe(ziel));
		}
		// Sprache
		for (const s of SPRACHEN) {
			if (s.code === sprache()) continue;
			neu(
				G.sprache,
				`sprache-${s.code}`,
				t('befehle.sprache', { name: s.name }),
				() => wechseln(s.code),
				s.kurz
			);
		}
		// Ansicht und Werkzeuge: dieselben Texte wie in der Kürzel-Übersicht
		for (const k of ['d', 'k', '+', '-', 'f', 'a']) {
			neu(
				G.ansicht,
				`taste-${k}`,
				kuerzel[k.toUpperCase()] ?? kuerzel[k],
				aktionen[k],
				k.toUpperCase()
			);
		}
		for (const p of t('cockpit.profile')) {
			neu(G.ansicht, `profil-${p.id}`, t('befehle.profil', { name: p.name }), () => profil(p.id));
		}
		for (const k of ['b', 'v', 'r', 'l', 's', 't', '?']) {
			neu(
				G.werkzeuge,
				`taste-${k}`,
				kuerzel[k.toUpperCase()] ?? kuerzel[k],
				aktionen[k],
				k.toUpperCase()
			);
		}
		if (document.querySelector('dialog.anfrage')) {
			neu(G.werkzeuge, 'anfrage', t('befehle.anfrage'), () =>
				window.dispatchEvent(new CustomEvent('punkto:anfrage'))
			);
		}
		if (document.querySelector('#check .auto')) {
			neu(G.werkzeuge, 'pruefen', t('befehle.pruefen'), () =>
				document.querySelector('#check .auto button.taste.voll')?.click()
			);
		}
		befehle = liste;
	}

	const treffer = $derived.by(() => {
		const woerter = normal(suche).split(/\s+/).filter(Boolean);
		return befehle.filter((b) => {
			const heu = normal(`${b.text} ${b.gruppe} ${b.taste}`);
			return woerter.every((w) => heu.includes(w));
		});
	});
	const gruppen = $derived(
		treffer.reduce((g, b) => {
			(g.at(-1)?.name === b.gruppe
				? g.at(-1).befehle
				: (g.push({ name: b.gruppe, befehle: [] }), g.at(-1).befehle)
			).push(b);
			return g;
		}, [])
	);
	const aktiv = $derived(treffer[Math.min(aktivIndex, treffer.length - 1)]);

	// Neue Suche: zurück zum ersten Treffer. Kurz danach ansagen, wie viele passen.
	$effect(() => {
		suche;
		aktivIndex = 0;
	});
	$effect(() => {
		const n = treffer.length;
		if (!offen) return;
		const uhr = setTimeout(() => {
			status = n === 1 ? t('befehle.anzahl1') : n ? t('befehle.anzahl', { n }) : t('befehle.keine');
		}, 450);
		return () => clearTimeout(uhr);
	});

	export function oeffnen() {
		vorher = document.activeElement;
		suche = '';
		status = '';
		sammeln();
		fenster.showModal();
		offen = true;
	}
	export function umschalten() {
		if (fenster?.open) fenster.close();
		else oeffnen();
	}

	async function ausfuehren(b) {
		if (!b) return;
		fenster.close();
		await tick();
		b.tun?.();
	}

	function taste(e) {
		const n = treffer.length;
		if (!n) return;
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			aktivIndex = (aktivIndex + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
			tick().then(() =>
				document.getElementById(`befehl-${aktiv?.id}`)?.scrollIntoView({ block: 'nearest' })
			);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			ausfuehren(aktiv);
		}
	}

	/** Zum Abschnitt springen: Der Fokus kommt auf die Überschrift (wie bei einem Sprunglink) */
	function gehe(ziel) {
		const el = document.querySelector(ziel);
		if (!el) return;
		const fokus = ziel === '#hauptinhalt' ? el : (el.querySelector('h2') ?? el);
		if (!fokus.hasAttribute('tabindex')) fokus.setAttribute('tabindex', '-1');
		const verhalten = einstellungen.bewegungErlaubt ? 'smooth' : 'auto';
		if (ziel === '#hauptinhalt') window.scrollTo({ top: 0, behavior: verhalten });
		else el.scrollIntoView({ behavior: verhalten, block: 'start' });
		fokus.focus({ preventScroll: true });
	}

	function wechseln(code) {
		document.documentElement.classList.add('sprachwechsel');
		try {
			sessionStorage.setItem('sprachwechsel', '1');
		} catch {
			// ohne sessionStorage landet der Fokus am Seitenanfang
		}
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- startseite() benutzt resolve()
		goto(startseite(code), { reset: false });
	}
</script>

<dialog
	bind:this={fenster}
	class="befehle feld-papier"
	aria-labelledby="befehle-titel"
	onclose={() => {
		offen = false;
		if (vorher?.isConnected) vorher.focus();
	}}
	onclick={(e) => e.target === fenster && fenster.close()}
>
	<div class="innen">
		<div class="kopf">
			<h2 id="befehle-titel" class="plakat text-2xl">{t('befehle.titel')}</h2>
			<button type="button" class="zu" onclick={() => fenster.close()}>
				<span aria-hidden="true">×</span>
				<span class="sr-only">{t('befehle.schliessen')}</span>
			</button>
		</div>

		<label for="befehle-suche" class="mt-3 block font-extrabold">{t('befehle.suche')}</label>
		<!-- svelte-ignore a11y_autofocus -->
		<input
			id="befehle-suche"
			class="suche"
			type="text"
			role="combobox"
			autocomplete="off"
			spellcheck="false"
			autofocus
			aria-expanded="true"
			aria-controls="befehle-liste"
			aria-autocomplete="list"
			aria-activedescendant={aktiv ? `befehl-${aktiv.id}` : undefined}
			aria-describedby="befehle-hilfe"
			bind:value={suche}
			onkeydown={taste}
		/>
		<p id="befehle-hilfe" class="mt-1 text-sm text-text-leise">{t('befehle.hilfe')}</p>

		<div id="befehle-liste" role="listbox" aria-label={t('befehle.liste')} class="liste">
			{#each gruppen as g, gi (g.name)}
				<div role="group" aria-labelledby="befehle-gruppe-{gi}">
					<div id="befehle-gruppe-{gi}" class="gruppe" aria-hidden="true">{g.name}</div>
					{#each g.befehle as b (b.id)}
						<!-- Auswahl per Tastatur läuft über das Suchfeld (aria-activedescendant), hier nur die Maus -->
						<!-- svelte-ignore a11y_click_events_have_key_events, a11y_interactive_supports_focus -->
						<div
							id="befehl-{b.id}"
							role="option"
							aria-selected={b === aktiv}
							class="befehl"
							class:aktiv={b === aktiv}
							onclick={() => ausfuehren(b)}
							onpointermove={() => (aktivIndex = treffer.indexOf(b))}
						>
							<span>{b.text}</span>
							{#if b.taste}<kbd aria-hidden="true">{b.taste}</kbd>{/if}
						</div>
					{/each}
				</div>
			{/each}
		</div>
		{#if !treffer.length}
			<p class="keine">{t('befehle.keine')}</p>
		{/if}
		<p role="status" class="sr-only">{status}</p>
	</div>
</dialog>

<style>
	.befehle {
		width: min(38rem, calc(100vw - 1.5rem));
		max-width: none;
		max-height: min(36rem, calc(100dvh - 2rem));
		margin: 10vh auto auto;
		padding: 0;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		box-shadow: var(--schatten-2);
		overflow: hidden;
	}
	.befehle[open] {
		display: flex;
		flex-direction: column;
	}
	.befehle::backdrop {
		background: rgb(12 10 9 / 0.55);
		backdrop-filter: blur(5px);
	}
	@media (prefers-reduced-motion: no-preference) {
		.befehle[open] {
			animation: auftauchen 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes auftauchen {
		from {
			opacity: 0;
			transform: translateY(-0.75rem) scale(0.98);
		}
	}
	.innen {
		display: flex;
		flex-direction: column;
		min-height: 0;
		padding: 1.25rem;
	}
	.kopf {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.zu {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-size: 1.5rem;
		line-height: 1;
	}
	.suche {
		width: 100%;
		min-height: 3.2rem;
		margin-top: 0.4rem;
		padding: 0 1rem;
		border-radius: var(--radius-s);
		border: 2px solid var(--color-text);
		background: var(--color-grund);
		color: var(--color-text);
		font: inherit;
		font-size: 1.1rem;
	}
	.liste {
		min-height: 0;
		margin-top: 0.75rem;
		overflow-y: auto;
		overscroll-behavior: contain;
	}
	.gruppe {
		padding: 0.6rem 0.5rem 0.25rem;
		font-size: 0.8rem;
		font-weight: 800;
		color: var(--color-text-leise);
	}
	.befehl {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: 2.75rem;
		padding: 0.4rem 0.75rem;
		border-radius: var(--radius-s);
		border: 2px solid transparent;
		font-weight: 700;
		cursor: pointer;
	}
	/* Die Wahl: Fläche UND Rahmen (nicht nur Farbe) */
	.befehl.aktiv {
		border-color: var(--color-text);
		background: var(--color-akzent-zart);
	}
	kbd {
		flex-shrink: 0;
		min-width: 1.9rem;
		padding: 0.1rem 0.45rem;
		border-radius: 0.45rem;
		border: 1px solid var(--color-rand-stark);
		font-family: var(--font-sans);
		font-size: 0.85rem;
		text-align: center;
	}
	.keine {
		padding: 1rem 0.5rem;
		font-weight: 700;
	}
	@media (forced-colors: active) {
		.befehl.aktiv {
			border-color: Highlight;
			forced-color-adjust: none;
			background: Highlight;
			color: HighlightText;
		}
	}
</style>
