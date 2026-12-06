<!--
  "Erlebe es selbst": ein Simulator für 5 Einschränkungen an einer kleinen Ticket-Seite.
  - Sehschwäche: Die Seite ist unscharf (Filter blur).
  - Protanopie, Deuteranopie und Tritanopie (Farbmatrizen aus dem Cockpit, Machado 2009).
  - Tunnelblick: Alles ist dunkel bis auf einen Kreis um Maus oder Tastatur-Fokus.
  - Makuladegeneration: genau umgekehrt. Ein dunkler, unscharfer Fleck sitzt dort, wo man hinschaut.
  - Legasthenie: Buchstaben in langen Wörtern tauschen die Plätze.
  - Zittern: Der Mauszeiger wackelt, Klicks landen etwas daneben.
  Der "Suisa Shehi Accessibility Shield" lässt die Einschränkung an und verbessert nur die Seite.
  Genau so ist es im echten Leben: Die Einschränkung bleibt, die Barriere verschwindet.

  Barrierefreiheit:
  - Die Seite darin ist echt (echte Tasten), aber für Screenreader steht jede Info immer als Text da:
    Status als Wort, der Lesetext unverdreht (sr-only). Die verdrehte Kopie ist aria-hidden.
  - Mit der Tastatur trifft man beim Zittern immer. Das ist Absicht: Tastatur ist die Lösung.
  - Ohne Bewegung (System oder Cockpit) wackelt und springt nichts. Die Wirkung wird beschrieben.
-->
<script>
	import { t } from '#lib/i18n';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';
	import Schalter from '#lib/zugang/Schalter.svelte';
	import { simulator, simulatorUmschalten } from '#lib/zugang/simulator.svelte.js';
	import Titel from './Titel.svelte';

	const arten = $derived(t('erleben.arten'));
	const demo = $derived(t('erleben.demo'));

	let art = $state('sehen');
	let loesung = $state(false);
	const aktuell = $derived(arten.find((a) => a.id === art));
	const bewegt = $derived(einstellungen.bewegungErlaubt);

	// Die Einschränkung bleibt auch mit Lösung. Nur die Seite ändert sich.
	const FILTER = {
		sehen: 'blur(2.2px)',
		protan: 'url(#cockpit-protan)',
		farbe: 'url(#cockpit-deutan)',
		blaugelb: 'url(#cockpit-tritan)'
	};
	// Ampelfarben der schlechten Seite (nur Farbe, wie leider oft im Web)
	const AMPEL = { frei: '#2f9e44', voll: '#f08c00', aus: '#e03131' };
	const SYMBOL = { frei: '✓', voll: '!', aus: '✕' };

	let buehne; // die Fläche der Beispiel-Seite (für Koordinaten)
	let meldung = $state('');

	function waehlen(id, name) {
		art = id;
		treffer = 0;
		daneben = 0;
		marke = null;
		meldung = '';
		ansagen(t('erleben.ansageArt', { name }));
	}

	/* ---------- Tunnelblick und Makula: ein Loch (oder ein Fleck) folgt Maus und Fokus ---------- */
	const folgt = $derived(art === 'tunnel' || art === 'makula');
	let loch = $state(null);
	function zeigerBewegt(e) {
		const r = buehne.getBoundingClientRect();
		const p = { x: e.clientX - r.left, y: e.clientY - r.top };
		if (folgt) loch = p;
		if (art === 'zittern') {
			maus = p;
			if (bewegt && !schleife) schleife = requestAnimationFrame(wackeln);
		}
	}
	function fokusRein(e) {
		if (!folgt) return;
		const r = buehne.getBoundingClientRect();
		const z = e.target.getBoundingClientRect();
		loch = { x: z.left + z.width / 2 - r.left, y: z.top + z.height / 2 - r.top };
	}

	/* ---------- Zittern: wackelnder Zeiger, Klicks landen daneben ---------- */
	let maus = $state(null);
	let wackel = $state({ x: 0, y: 0 });
	let schleife = 0;
	let treffer = $state(0);
	let daneben = $state(0);
	let marke = $state(null);
	const phasen = [0, 1.7, 3.1, 4.4];

	// Etwa 5 Schwingungen pro Sekunde, wie ein Ruhe-Zittern. Zwei Wellen übereinander wirken unruhiger.
	function wackeln(zeit) {
		const s = zeit / 1000;
		wackel = {
			x: 9 * Math.sin(s * 31 + phasen[0]) + 5 * Math.sin(s * 47 + phasen[1]),
			y: 9 * Math.sin(s * 37 + phasen[2]) + 5 * Math.sin(s * 53 + phasen[3])
		};
		schleife = maus && art === 'zittern' && bewegt ? requestAnimationFrame(wackeln) : 0;
	}
	function zeigerRaus() {
		maus = null;
	}

	function zaehlen(ziel) {
		if (treffer >= 3) return;
		if (ziel === 'buchen') {
			treffer++;
			if (treffer === 3) ansagen(demo.geschafft);
		} else {
			daneben++;
		}
	}

	// Ein Klick in der Beispiel-Seite (Delegation: die Tasten selbst brauchen keinen eigenen Handler)
	function klick(e) {
		const ziel = e.target.closest?.('[data-ziel]')?.dataset.ziel;
		if (art !== 'zittern') {
			if (ziel) meldung = ziel === 'buchen' ? demo.gebucht : demo.abgebrochen;
			return;
		}
		// Tastatur (Enter oder Leertaste): detail ist 0. Das trifft immer.
		if (e.detail === 0) {
			if (ziel) zaehlen(ziel);
			return;
		}
		// Maus oder Finger: Der Klick landet dort, wo der wackelnde Zeiger gerade ist, plus etwas Zufall.
		const w = bewegt ? wackel : { x: 0, y: 0 };
		const winkel = Math.random() * Math.PI * 2;
		const weite = Math.sqrt(Math.random()) * (bewegt ? 12 : 24);
		const x = e.clientX + w.x + Math.cos(winkel) * weite;
		const y = e.clientY + w.y + Math.sin(winkel) * weite;
		const unter = document.elementFromPoint(x, y)?.closest('[data-ziel]');
		const getroffen = unter && buehne.contains(unter) ? unter.dataset.ziel : null;
		const r = buehne.getBoundingClientRect();
		marke = { x: x - r.left, y: y - r.top, ok: getroffen === 'buchen', n: (marke?.n ?? 0) + 1 };
		zaehlen(getroffen);
	}

	/* ---------- Legasthenie: Buchstaben tauschen die Plätze ---------- */
	const lesetext = $derived(loesung ? demo.text : demo.textSchwer);
	let verdreht = $state('');

	// Fester Zufall (immer gleich), damit der verdrehte Text ohne Bewegung ruhig stehen bleibt
	function festerZufall(start) {
		let a = start;
		return () => {
			a = (a + 0x6d2b79f5) | 0;
			let z = Math.imul(a ^ (a >>> 15), 1 | a);
			z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
			return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
		};
	}
	const SPIEGEL = { b: 'd', d: 'b', p: 'q', q: 'p' };
	function verdrehen(text, zufall) {
		// Nur Wörter ab 4 Buchstaben. Kurze Wörter bleiben fast immer heil: Darum hilft kurze Sprache.
		return text.replace(/\p{L}{4,}/gu, (wort) => {
			if (zufall() > 0.5) return wort;
			const z = [...wort];
			const i = 1 + Math.floor(zufall() * (z.length - 3));
			[z[i], z[i + 1]] = [z[i + 1], z[i]];
			if (zufall() < 0.3) {
				const k = z.findIndex((b) => b in SPIEGEL);
				if (k >= 0) z[k] = SPIEGEL[z[k]];
			}
			return z.join('');
		});
	}
	$effect(() => {
		const quelle = lesetext;
		if (art !== 'legasthenie') return;
		if (!bewegt) {
			verdreht = verdrehen(quelle, festerZufall(7));
			return;
		}
		verdreht = verdrehen(quelle, Math.random);
		const uhr = setInterval(() => (verdreht = verdrehen(quelle, Math.random)), 420);
		return () => clearInterval(uhr);
	});
</script>

<section id="erleben" class="feld-tusche bogen" aria-labelledby="erleben-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="erleben-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('erleben.titel')} />
		</h2>
		<p class="vorspann">{t('erleben.vorspann')}</p>

		<div class="mt-14 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
			<!-- Links: Einschränkung wählen und Lösung einschalten -->
			<div class="min-w-0">
				<fieldset>
					<legend class="text-lg font-extrabold">{t('erleben.legende')}</legend>
					<div class="mt-4 grid gap-2">
						{#each arten as a (a.id)}
							<label class="art">
								<input
									type="radio"
									name="erleben-art"
									value={a.id}
									checked={art === a.id}
									onchange={() => waehlen(a.id, a.name)}
									class="sr-only"
								/>
								<span class="symbolbild" aria-hidden="true">
									<svg viewBox="0 0 32 32">
										{#if a.id === 'sehen'}
											<path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z" class="linie" />
											<circle cx="16" cy="16" r="4" class="voll" opacity="0.55" />
											<circle cx="16" cy="16" r="7" class="linie" opacity="0.35" />
										{:else if a.id === 'protan'}
											<circle cx="16" cy="16" r="11" class="linie" />
											<path d="M16 5a11 11 0 0 0 0 22Z" class="voll" opacity="0.6" />
										{:else if a.id === 'farbe'}
											<circle cx="12" cy="16" r="8" class="voll" opacity="0.6" />
											<circle cx="20" cy="16" r="8" class="linie" />
										{:else if a.id === 'blaugelb'}
											<circle cx="16" cy="16" r="11" class="linie" />
											<path d="M5 16a11 11 0 0 1 22 0Z" class="voll" opacity="0.6" />
										{:else if a.id === 'tunnel'}
											<rect x="3" y="3" width="26" height="26" rx="6" class="voll" opacity="0.8" />
											<circle cx="16" cy="16" r="5.5" class="loch" />
										{:else if a.id === 'makula'}
											<rect x="3" y="3" width="26" height="26" rx="6" class="linie" />
											<circle cx="16" cy="16" r="6.5" class="voll" opacity="0.8" />
										{:else if a.id === 'legasthenie'}
											<text x="16" y="22" text-anchor="middle" class="buchstaben">bd</text>
										{:else}
											<path d="M4 18c2-5 4 5 6 0s4 5 6 0 4 5 6 0 4 5 6 0" class="linie" />
											<circle cx="16" cy="9" r="2.5" class="voll" />
										{/if}
									</svg>
								</span>
								<span class="min-w-0">
									<span class="block font-extrabold">{a.name}</span>
									<span class="block text-sm text-text-leise">{a.kurz}</span>
								</span>
							</label>
						{/each}
					</div>
				</fieldset>

				<div class="loesung-schalter mt-6" class:an={loesung}>
					<svg class="schild" viewBox="0 0 32 32" aria-hidden="true">
						<path d="M16 3 5 7v8c0 7 4.7 12 11 14 6.3-2 11-7 11-14V7Z" />
						<path d="m11 16 3.5 3.5L21 13" class="haken" />
					</svg>
					<Schalter
						bind:an={loesung}
						beschriftung={t('erleben.loesung')}
						beschreibung={t('erleben.loesungInfo')}
						onumschalten={(w) =>
							ansagen(t('erleben.ansageLoesung', { an: w ? t('erleben.an') : t('erleben.aus') }))}
					/>
				</div>
			</div>

			<!-- Rechts: die Beispiel-Seite im Browserfenster -->
			<div class="min-w-0">
				<div
					class="fenster"
					class:geschuetzt={loesung}
					class:tunnel={art === 'tunnel'}
					class:zittern={art === 'zittern'}
					class:wackelt={art === 'zittern' && bewegt}
				>
					<div class="leiste" aria-hidden="true">
						<i></i><i></i><i></i>
						<span>{t('reparatur.mock.adresse')}</span>
						<strong class="modus" class:an={loesung}>
							{loesung ? t('erleben.schildKurz') : aktuell.name}
						</strong>
					</div>

					<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
					<div
						bind:this={buehne}
						class="flaeche feld-papier"
						role="region"
						aria-label={t('erleben.buehne')}
						onclick={klick}
						onpointermove={zeigerBewegt}
						onpointerleave={zeigerRaus}
						onfocusin={fokusRein}
						style:--x={loch ? `${loch.x}px` : '50%'}
						style:--y={loch ? `${loch.y}px` : '45%'}
					>
						<div class="seite" class:gut={loesung} style:filter={FILTER[art] ?? 'none'}>
							<img class="d-plakat" src="/plakate/plakat-01.svg" alt="" width="400" height="600" />
							<p class="d-titel">{demo.titel}</p>

							{#if art === 'legasthenie'}
								<p class="d-text">
									<span aria-hidden="true">{verdreht}</span>
									<span class="sr-only">{lesetext}</span>
								</p>
							{:else}
								<p class="d-text">{lesetext}</p>
							{/if}

							<div class="d-zeiten">
								<p class="d-heute">{demo.heute}</p>
								<ul>
									{#each demo.zeiten as [zeit, status] (zeit)}
										<li class:weg={status === 'aus'}>
											<span class="zeit">{zeit}</span>
											{#if loesung}
												<span class="pille {status}">
													<span class="zeichen" aria-hidden="true">{SYMBOL[status]}</span>
													{demo.status[status]}
												</span>
											{:else}
												<!-- Schlecht: nur ein Farbpunkt. Für Screenreader steht der Status trotzdem als Wort da. -->
												<span class="punkt" style:background={AMPEL[status]} aria-hidden="true"
												></span>
												<span class="sr-only">{demo.status[status]}</span>
											{/if}
										</li>
									{/each}
								</ul>
							</div>

							{#if !loesung}
								<p class="d-legende">{demo.legende}</p>
							{/if}

							<div class="d-knoepfe">
								<button type="button" class="d-knopf haupt" data-ziel="buchen">
									{demo.buchen}
								</button>
								<button type="button" class="d-knopf" data-ziel="abbrechen">
									{demo.abbrechen}
								</button>
							</div>

							<p class="d-meldung" role="status">{art === 'zittern' ? '' : meldung}</p>
						</div>

						<!-- Tunnelblick: dunkle Maske mit einem Loch -->
						{#if art === 'tunnel'}
							<div class="tunnelmaske" aria-hidden="true"></div>
						{:else if art === 'makula'}
							<div class="makulafleck" aria-hidden="true"></div>
						{/if}

						<!-- Zittern: der wackelnde Zeiger und wo der Klick gelandet ist -->
						{#if art === 'zittern' && bewegt && maus}
							<svg
								class="zeiger"
								viewBox="0 0 24 24"
								aria-hidden="true"
								style:transform="translate({maus.x + wackel.x}px, {maus.y + wackel.y}px)"
							>
								<path d="M2 2l7.5 19 2.6-7.6L19.8 11Z" />
							</svg>
						{/if}
						{#if art === 'zittern' && marke}
							{#key marke.n}
								<span
									class="marke"
									class:ok={marke.ok}
									aria-hidden="true"
									style:left="{marke.x}px"
									style:top="{marke.y}px"
								>
									{marke.ok ? '✓' : '✕'}
								</span>
							{/key}
						{/if}
					</div>
				</div>

				<!-- Unter dem Fenster: Aufgabe (Zittern) oder Hinweis (Tunnel) -->
				{#if art === 'zittern'}
					<div class="aufgabe">
						<p class="font-bold">{demo.aufgabe}</p>
						<dl class="zaehler">
							<div>
								<dt>{demo.treffer}</dt>
								<dd>{treffer}</dd>
							</div>
							<div>
								<dt>{demo.daneben}</dt>
								<dd>{daneben}</dd>
							</div>
						</dl>
						<p role="status" class="font-extrabold text-akzent">
							{treffer >= 3 ? demo.geschafft : ''}
						</p>
						<button
							type="button"
							class="taste"
							onclick={() => {
								treffer = 0;
								daneben = 0;
								marke = null;
							}}
						>
							{demo.nochmal}
						</button>
						<p class="w-full text-text-leise">{demo.tastatur}</p>
					</div>
				{:else if folgt}
					<p class="aufgabe text-text-leise">{t('erleben.tunnelHinweis')}</p>
				{/if}
				{#if !bewegt && (art === 'zittern' || art === 'legasthenie')}
					<p class="mt-3 text-text-leise">{t('erleben.bewegungAus')}</p>
				{/if}

				<!-- Erklärung zur gewählten Einschränkung -->
				<article class="erklaerung" aria-labelledby="erleben-name">
					<h3 id="erleben-name" class="plakat text-[clamp(1.6rem,5vw,2.4rem)]">{aktuell.name}</h3>
					<dl class="mt-4 grid gap-5 md:grid-cols-2">
						<div>
							<dt class="font-extrabold">{t('erleben.wasIst')}</dt>
							<dd class="mt-1 text-lg">{aktuell.info}</dd>
						</div>
						<div>
							<dt class="font-extrabold">{t('erleben.wasHilft')}</dt>
							<dd class="mt-1 text-lg">{aktuell.hilft}</dd>
						</div>
					</dl>
					<p class="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-leise">
						<span class="font-bold">{aktuell.wcag}</span>
						<span>{t('erleben.vereinfacht')}</span>
					</p>
				</article>
			</div>
		</div>

		<!-- Und blind? Der Screenreader-Simulator macht den ganzen Bildschirm schwarz (Cockpit, Taste R) -->
		<article class="blind mt-10" aria-labelledby="blind-titel">
			<div class="blind-bild" aria-hidden="true">
				<svg viewBox="0 0 48 32">
					<path d="M4 16c6-8 12-12 20-12s14 4 20 12c-6 8-12 12-20 12S10 24 4 16Z" />
					<path d="M8 28 40 4" />
				</svg>
			</div>
			<div class="min-w-0">
				<h3 id="blind-titel" class="plakat text-[clamp(1.6rem,4vw,2.3rem)]">
					{t('screenreader.erleben.titel')}
				</h3>
				<p class="mt-3 max-w-[58ch] text-lg">{t('screenreader.erleben.text')}</p>
				<div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
					<button type="button" class="taste voll" onclick={simulatorUmschalten}>
						{simulator.an ? t('screenreader.beenden') : t('screenreader.start')}
					</button>
					<p class="text-text-leise">{t('screenreader.erleben.mobil')}</p>
				</div>
			</div>
		</article>
	</div>
</section>

<style>
	/* ----- Auswahl-Karten links ----- */
	.art {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		min-height: 3.75rem;
		padding: 0.6rem 0.9rem 0.6rem 0.6rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand-stark);
		cursor: pointer;
		transition:
			background-color 0.2s,
			border-color 0.2s;
	}
	.art:hover {
		background: var(--color-akzent-zart);
	}
	/* Gewählt: gefüllt UND dicker Rand (nicht nur Farbe) */
	.art:has(:checked) {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
		color: var(--color-auf-akzent);
		box-shadow: inset 0 0 0 2px var(--color-grund);
	}
	.art:has(:checked) .text-text-leise {
		color: inherit;
	}
	.art:has(:focus-visible) {
		outline: 4px solid var(--color-fokus);
		outline-offset: 3px;
		box-shadow: 0 0 0 3px var(--color-text);
	}
	.symbolbild {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.6rem;
		height: 2.6rem;
		border-radius: 0.8rem;
		border: 1px solid currentColor;
	}
	.symbolbild svg {
		width: 1.7rem;
		height: 1.7rem;
		overflow: visible;
	}
	.linie {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.voll {
		fill: currentColor;
	}
	.loch {
		fill: var(--color-grund);
	}
	.art:has(:checked) .loch {
		fill: var(--color-akzent);
	}
	.buchstaben {
		fill: currentColor;
		font-size: 17px;
		font-weight: 800;
		font-family: var(--font-sans);
	}
	/* Der Shield: Rahmen und Schild-Symbol leuchten gelb, wenn er an ist */
	.loesung-schalter {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand-stark);
		padding: 0.35rem 0.35rem 0.35rem 0.9rem;
		transition:
			border-color 0.3s,
			box-shadow 0.3s;
	}
	.loesung-schalter :global(.schalter) {
		flex: 1;
		min-width: 0;
	}
	.loesung-schalter.an {
		border-color: var(--color-akzent);
		box-shadow: 0 0 0 1px var(--color-akzent);
	}
	.schild {
		flex-shrink: 0;
		width: 2.2rem;
		height: 2.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linejoin: round;
	}
	.schild .haken {
		stroke-linecap: round;
		opacity: 0;
	}
	.an .schild path:first-child {
		fill: var(--color-akzent);
		stroke: var(--color-akzent);
	}
	.an .schild .haken {
		stroke: var(--color-auf-akzent);
		stroke-width: 3;
		opacity: 1;
	}
	.fenster.geschuetzt {
		border-color: var(--color-akzent);
		box-shadow:
			0 0 0 2px var(--color-akzent),
			var(--schatten-2);
	}

	/* ----- Das Browserfenster ----- */
	.fenster {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
		box-shadow: var(--schatten-2);
	}
	.leiste {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.7rem 1rem;
		border-bottom: 1px solid var(--color-rand);
		font-size: 0.85rem;
	}
	.leiste i {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
	}
	.leiste span {
		margin-left: 0.5rem;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		color: var(--color-text-leise);
	}
	.modus {
		margin-left: auto;
		flex-shrink: 0;
		max-width: 60%;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		padding: 0.15rem 0.7rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
	}
	.modus.an {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
		color: var(--color-auf-akzent);
	}
	.flaeche {
		position: relative;
		container-type: inline-size;
		touch-action: manipulation;
	}

	/* ----- Die Beispiel-Seite: SCHLECHT (Standard) ----- */
	.seite {
		display: grid;
		grid-template-columns: 5rem minmax(0, 1fr) auto;
		grid-template-areas:
			'plakat titel zeiten'
			'plakat text zeiten'
			'legende legende knoepfe'
			'meldung meldung meldung';
		align-items: start;
		gap: 0.5rem 1rem;
		min-height: 24rem;
		padding: 1.1rem;
		font-family: var(--font-display);
		font-size: 0.82rem;
		line-height: 1.22;
		text-align: justify;
		color: var(--color-text-leise);
	}
	@media (prefers-reduced-motion: no-preference) {
		.seite {
			transition: filter 0.4s;
		}
	}
	.d-plakat {
		grid-area: plakat;
		width: 100%;
		border-radius: var(--radius-s);
	}
	.d-titel {
		grid-area: titel;
		font-size: 1.05rem;
		font-weight: 600;
		text-align: left;
		color: var(--color-text);
	}
	.d-text {
		grid-area: text;
		max-width: 46ch;
	}
	.d-zeiten {
		grid-area: zeiten;
		justify-self: end;
		text-align: right;
	}
	.d-heute {
		font-size: 0.7rem;
	}
	.d-zeiten li {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 0.35rem;
		font-variant-numeric: tabular-nums;
	}
	.punkt {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: var(--radius-pille);
		forced-color-adjust: none;
	}
	.d-legende {
		grid-area: legende;
		align-self: end;
		font-size: 0.7rem;
		text-align: left;
	}
	.d-knoepfe {
		grid-area: knoepfe;
		justify-self: end;
		align-self: end;
		display: flex;
		gap: 2px;
	}
	.d-knopf {
		min-width: 26px;
		min-height: 26px;
		padding: 0 0.45rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		font-size: 0.75rem;
		font-family: inherit;
	}
	.d-knopf.haupt {
		background: var(--color-akzent);
		border-color: var(--color-akzent);
		color: var(--color-auf-akzent);
	}
	.d-meldung {
		grid-area: meldung;
		font-family: var(--font-sans);
		font-weight: 800;
		color: var(--color-text);
	}
	.d-meldung:empty {
		display: none;
	}

	/* Schmale Fenster: eine Spalte, aber die wichtigen Dinge kleben weiter am Rand */
	@container (max-width: 34rem) {
		.seite:not(.gut) {
			grid-template-columns: 4rem minmax(0, 1fr);
			grid-template-areas:
				'plakat titel'
				'text text'
				'zeiten zeiten'
				'legende legende'
				'knoepfe knoepfe'
				'meldung meldung';
		}
	}

	/* ----- Die Beispiel-Seite: GUT (unsere Lösung) ----- */
	.seite.gut {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 28rem;
		margin-inline: auto;
		padding: 1.6rem 1.25rem;
		font-family: var(--font-sans);
		font-size: 1.15rem;
		line-height: 1.7;
		letter-spacing: 0.02em;
		word-spacing: 0.06em;
		text-align: left;
		color: var(--color-text);
	}
	.gut .d-plakat {
		width: 4.5rem;
	}
	.gut .d-titel {
		font-family: var(--font-sans);
		font-size: 1.6rem;
		font-weight: 800;
		line-height: 1.2;
	}
	.gut .d-zeiten {
		justify-self: auto;
		text-align: left;
	}
	.gut .d-heute {
		font-size: 1rem;
		font-weight: 800;
	}
	.gut .d-zeiten ul {
		display: grid;
		gap: 0.5rem;
		margin-top: 0.4rem;
	}
	.gut .d-zeiten li {
		justify-content: space-between;
		gap: 1rem;
		font-weight: 800;
	}
	.gut li.weg .zeit {
		text-decoration: line-through;
		text-decoration-thickness: 2px;
	}
	.pille {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.1rem 0.8rem 0.1rem 0.15rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--c);
		font-size: 1rem;
	}
	.pille.frei {
		--c: #0b6b50;
	}
	.pille.voll {
		--c: #8f4b00;
	}
	.pille.aus {
		--c: #b3261e;
	}
	.pille .zeichen {
		display: grid;
		place-items: center;
		width: 1.6rem;
		height: 1.6rem;
		border-radius: var(--radius-pille);
		background: var(--c);
		color: #ffffff;
		font-size: 0.9rem;
		forced-color-adjust: none;
	}
	.gut .d-knoepfe {
		flex-direction: column;
		align-self: stretch;
		gap: 1rem;
		margin-top: 0.5rem;
	}
	.gut .d-knopf {
		min-height: 3.5rem;
		padding: 0 1.5rem;
		border-radius: var(--radius-pille);
		border-width: 2px;
		font-family: var(--font-sans);
		font-size: 1.15rem;
		font-weight: 800;
	}

	/* ----- Tunnelblick ----- */
	.tunnelmaske {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(
			circle 6.5rem at var(--x) var(--y),
			transparent 55%,
			rgb(4 4 20 / 0.97) 100%
		);
		forced-color-adjust: none;
	}

	/* ----- Makuladegeneration: dunkler, unscharfer Fleck dort, wo man hinschaut ----- */
	.makulafleck {
		position: absolute;
		left: var(--x);
		top: var(--y);
		width: 11rem;
		height: 11rem;
		translate: -50% -50%;
		border-radius: 50%;
		pointer-events: none;
		background: rgb(12 12 24 / 0.55);
		backdrop-filter: blur(9px) brightness(0.45) saturate(0.3);
		mask-image: radial-gradient(circle, #000 42%, transparent 70%);
		forced-color-adjust: none;
	}

	/* ----- Zittern ----- */
	.wackelt .flaeche,
	.wackelt .flaeche * {
		cursor: none !important;
	}
	.zeiger {
		position: absolute;
		left: -2px;
		top: -2px;
		width: 1.6rem;
		height: 1.6rem;
		pointer-events: none;
		fill: #ffffff;
		stroke: #000000;
		stroke-width: 1.6;
		stroke-linejoin: round;
		filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.4));
		forced-color-adjust: none;
	}
	.marke {
		position: absolute;
		display: grid;
		place-items: center;
		width: 1.6rem;
		height: 1.6rem;
		margin: -0.8rem 0 0 -0.8rem;
		border-radius: var(--radius-pille);
		background: #b3261e;
		color: #ffffff;
		font-size: 0.85rem;
		font-weight: 700;
		pointer-events: none;
		box-shadow: 0 0 0 3px #ffffff;
		forced-color-adjust: none;
	}
	.marke.ok {
		background: #0b6b50;
	}
	@media (prefers-reduced-motion: no-preference) {
		.marke {
			animation: landen 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
		}
	}
	@keyframes landen {
		from {
			transform: scale(0);
		}
	}

	/* ----- Unter dem Fenster ----- */
	.aufgabe {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
		margin-top: 1.1rem;
	}
	.zaehler {
		display: flex;
		gap: 0.5rem;
	}
	.zaehler div {
		display: flex;
		gap: 0.4rem;
		padding: 0.25rem 0.8rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
	}
	.zaehler dd {
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}
	@media (forced-colors: active) {
		.art:has(:checked),
		.modus.an {
			forced-color-adjust: none;
			background: Highlight;
			border-color: Highlight;
			color: HighlightText;
		}
	}
	.blind {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: clamp(1.2rem, 3vw, 2.5rem);
		padding: clamp(1.4rem, 3.5vw, 2.4rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background:
			radial-gradient(circle, rgb(255 255 255 / 0.08) 1.5px, transparent 2px) 0 0 / 16px 16px,
			#000000;
		color: #ffffff;
	}
	.blind-bild {
		display: grid;
		place-items: center;
		width: clamp(4.5rem, 10vw, 7rem);
		aspect-ratio: 1;
		border-radius: 50%;
		border: 2px solid var(--color-akzent);
		color: var(--color-akzent);
	}
	.blind-bild svg {
		width: 60%;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
	}
	@media (max-width: 560px) {
		.blind {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.erklaerung {
		margin-top: 2rem;
		padding: clamp(1.25rem, 3vw, 2rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
	}
</style>
