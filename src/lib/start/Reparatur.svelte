<!--
  "Eine Seite wird gesund": Scroll-Geschichte in 6 Schritten.
  Rechts klebt ein Browserfenster mit einer kaputten Ticket-Seite. Bei jedem Schritt wird sie ein Stück repariert,
  und die Punkte steigen von 19 auf 100.

  Barrierefreiheit:
  - Der Inhalt steht komplett in den 6 Schritten links (echter Text mit h3). Das Fenster ist nur ein Bild davon:
    inert (nicht fokussierbar, für Screenreader aus). Darum darf die kaputte Seite darin auch schlechten Kontrast haben.
  - Scrollen ist nicht nötig: Die Tasten "Zurück" und "Weiter" gehen genauso.
  - Kleben (sticky) nur auf großen Bildschirmen. Bei 400 % Zoom steht das Fenster einfach über den Schritten.
  - Ohne Bewegung wechseln die Zustände sofort, ohne Übergänge.
-->
<script>
	import { onMount } from 'svelte';
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';

	import { t } from '#lib/i18n';
	import Titel from './Titel.svelte';

	const START = 19;
	// Die 6 Schritte kommen aus dem Wörterbuch (de, en, fr)
	const schritte = $derived(t('reparatur.schritte'));

	/** 0 = kaputt, 1 bis 6 = so viele Schritte sind repariert */
	let stufe = $state(0);
	let breit = $state(false);
	let artikel = [];
	let fokusPlatz = $state(2);

	const punkte = $derived(stufe === 0 ? START : schritte[stufe - 1].punkte);
	const anzeige = new Tween(START, { duration: 700, easing: cubicOut });
	$effect(() => {
		anzeige.set(punkte, { duration: einstellungen.bewegungErlaubt ? 700 : 0 });
	});

	const UMFANG = 2 * Math.PI * 52;
	const urteil = $derived(
		t('reparatur.urteile')[punkte === 100 ? 3 : punkte >= 75 ? 2 : punkte >= 45 ? 1 : 0]
	);

	// Beim Scrollen: Wie viele Schritte haben die Mitte vom Bildschirm schon überquert?
	function messen() {
		if (!breit) return;
		const mitte = innerHeight * 0.55;
		stufe = artikel.filter((a) => a && a.getBoundingClientRect().top < mitte).length;
	}

	onMount(() => {
		const mq = matchMedia('(min-width: 1024px) and (min-height: 600px)');
		const pruefen = () => {
			breit = mq.matches;
			messen();
		};
		pruefen();
		mq.addEventListener('change', pruefen);

		let wartet = false;
		const scrollen = () => {
			if (wartet) return;
			wartet = true;
			requestAnimationFrame(() => {
				messen();
				wartet = false;
			});
		};
		window.addEventListener('scroll', scrollen, { passive: true });
		return () => {
			mq.removeEventListener('change', pruefen);
			window.removeEventListener('scroll', scrollen);
		};
	});

	// Schritt 5: Der Fokus-Ring wandert durch Name, E-Mail und Taste. Ohne Bewegung bleibt er auf der Taste.
	$effect(() => {
		if (stufe < 5 || !einstellungen.bewegungErlaubt) {
			fokusPlatz = 2;
			return;
		}
		fokusPlatz = 0;
		const uhr = setInterval(() => (fokusPlatz = (fokusPlatz + 1) % 3), 950);
		return () => clearInterval(uhr);
	});

	/** Für die Tasten "Zurück" und "Weiter" */
	function gehe(neu) {
		neu = Math.max(0, Math.min(schritte.length, neu));
		if (breit && neu > 0) {
			// Auf großen Bildschirmen scrollen wir zum Schritt. Das Scrollen setzt dann die Stufe.
			artikel[neu - 1]?.scrollIntoView({
				block: 'center',
				behavior: einstellungen.bewegungErlaubt ? 'smooth' : 'auto'
			});
		}
		stufe = neu;
		const s = schritte[neu - 1];
		ansagen(
			neu === 0
				? t('reparatur.ansageStart', { n: START })
				: t('reparatur.ansageSchritt', { n: neu, titel: s.titel, punkte: s.punkte })
		);
	}
</script>

<section id="reparatur" class="feld-papier bogen relative" aria-labelledby="reparatur-titel">
	<div class="mx-auto max-w-[96rem] px-5 pt-24 pb-16 sm:px-8 lg:pt-32">
		<h2 id="reparatur-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('reparatur.titel')} />
		</h2>
		<p class="vorspann">{t('reparatur.vorspann', { n: START })}</p>
	</div>

	<div
		class="mx-auto grid max-w-[96rem] gap-10 px-5 pb-28 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16"
	>
		<!-- Rechts (am Handy oben): das Fenster mit Punkten und Tasten -->
		<div class="min-w-0 lg:order-2">
			<div class="klebt" class:breit>
				<div class="buehne-kopf">
					<div class="punkte-ring" aria-hidden="true">
						<svg viewBox="0 0 120 120">
							<circle cx="60" cy="60" r="52" class="spur" />
							<circle
								cx="60"
								cy="60"
								r="52"
								class="wert"
								class:voll={punkte === 100}
								style:stroke-dasharray={UMFANG}
								style:stroke-dashoffset={UMFANG * (1 - anzeige.current / 100)}
							/>
						</svg>
						<span>{Math.round(anzeige.current)}</span>
					</div>
					<p class="text-lg leading-snug">
						<strong class="block text-2xl">{t('reparatur.punkte', { n: punkte })}</strong>
						{urteil}
					</p>
				</div>

				<!-- Das Bild einer Website. inert: nicht anklickbar, nicht fokussierbar, für Screenreader aus. -->
				<div
					class="fenster"
					class:s1={stufe >= 1}
					class:s2={stufe >= 2}
					class:s3={stufe >= 3}
					class:s4={stufe >= 4}
					class:s5={stufe >= 5}
					class:s6={stufe >= 6}
					inert
					aria-hidden="true"
				>
					<div class="leiste">
						<i></i><i></i><i></i>
						<span>{t('reparatur.mock.adresse')}</span>
					</div>
					<div class="seite">
						<div class="plakat-box">
							<img src="/plakate/plakat-01.svg" alt="" width="400" height="600" />
							<div class="blase">
								<svg viewBox="0 0 24 24">
									<path
										d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2-3.7v7.4a4.5 4.5 0 0 0 2-3.7Z"
										fill="currentColor"
									/>
								</svg>
								<span class="alt-schlecht">{t('reparatur.mock.altSchlecht')}</span>
								<span class="alt-gut">{t('reparatur.mock.altGut')}</span>
							</div>
						</div>
						<div class="info">
							<p class="m-titel">{t('reparatur.mock.film')}</p>
							<p class="m-text">{t('reparatur.mock.zeit')}</p>
							<div class="m-feld" class:f={stufe >= 5 && fokusPlatz === 0}>
								<span class="m-label"><span>{t('reparatur.mock.name')}</span></span>
								<span class="m-input">
									<span class="m-platz">{t('reparatur.mock.namePlatz')}</span>
									<span class="m-wert">{t('reparatur.mock.nameWert')}</span>
								</span>
							</div>
							<div class="m-feld email" class:f={stufe >= 5 && fokusPlatz === 1}>
								<span class="m-label"><span>{t('reparatur.mock.email')}</span></span>
								<span class="m-input">
									<span class="m-platz">{t('reparatur.mock.email')}</span>
									<span class="m-wert">{t('reparatur.mock.emailWert')}</span>
								</span>
								<span class="m-fehler">
									<span><b>!</b> {t('reparatur.mock.fehler')}</span>
								</span>
							</div>
							<span class="m-knopf" class:f={stufe >= 5 && fokusPlatz === 2}>
								{t('reparatur.mock.knopf')}
							</span>
						</div>
					</div>

					<!-- Reparatur-Licht: ein gelber Streifen fährt einmal über die Seite -->
					{#key stufe}
						{#if stufe > 0}
							<div class="scan"></div>
							<p class="pflaster">
								{t('reparatur.repariert', {
									wcag: schritte[stufe - 1].wcag,
									titel: schritte[stufe - 1].titel
								})}
							</p>
						{/if}
					{/key}
				</div>

				<div class="steuerung">
					<button
						type="button"
						class="taste"
						onclick={() => gehe(stufe - 1)}
						disabled={stufe === 0}
					>
						{t('reparatur.zurueck')}
					</button>
					<p class="flex-1 text-center font-bold">
						{stufe === 0 ? t('reparatur.start') : t('reparatur.schritt', { n: stufe })}
					</p>
					<button
						type="button"
						class="taste voll"
						onclick={() => gehe(stufe + 1)}
						disabled={stufe === 6}
					>
						{t('reparatur.weiter')}
					</button>
				</div>
			</div>
		</div>

		<!-- Links: die 6 Schritte als echter Text -->
		<ol class="schritte min-w-0 lg:order-1">
			{#each schritte as s, i (i)}
				<li bind:this={artikel[i]} class="schritt" class:aktiv={stufe === i + 1}>
					<div class="karte rahmen-karte p-6 sm:p-8">
						<p class="nummer" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
						<h3 class="plakat mt-2 text-[clamp(1.4rem,7vw,2.25rem)]">
							<span class="sr-only">{t('reparatur.schrittSr', { n: i + 1 })}</span>
							{s.titel}
						</h3>
						<p class="mt-2 font-bold text-text-leise">WCAG {s.wcag}</p>
						<dl class="mt-5 space-y-3 text-lg">
							<div>
								<dt class="font-extrabold">{t('reparatur.vorher')}</dt>
								<dd>{s.vorher}</dd>
							</div>
							<div>
								<dt class="font-extrabold">{t('reparatur.nachher')}</dt>
								<dd>{s.nachher}</dd>
							</div>
						</dl>
						<p class="mt-5 font-bold">{t('reparatur.danach', { n: s.punkte })}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	/* ===== Kleben nur auf großen Bildschirmen ===== */
	.klebt.breit {
		position: sticky;
		top: 6.6rem;
	}
	/* Das Fenster darf nur so groß werden, dass alles in den Bildschirm passt */
	.klebt.breit .fenster {
		max-width: calc((100vh - 16rem) / 0.75);
		margin-inline: auto;
	}

	.buehne-kopf {
		display: flex;
		align-items: center;
		gap: 1.2rem;
		margin-bottom: 0.9rem;
	}
	.punkte-ring {
		position: relative;
		flex-shrink: 0;
		width: 4.6rem;
		height: 4.6rem;
	}
	.punkte-ring svg {
		width: 100%;
		height: 100%;
		transform: rotate(-90deg);
	}
	.punkte-ring circle {
		fill: none;
		stroke-width: 12;
	}
	.spur {
		stroke: var(--color-akzent-zart);
	}
	.wert {
		stroke: var(--color-akzent);
		stroke-linecap: round;
	}
	.wert.voll {
		stroke: var(--color-erfolg);
	}
	.punkte-ring span {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: 1.7rem;
		font-variant-numeric: tabular-nums;
	}

	.steuerung {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.8rem;
		margin-top: 0.9rem;
	}
	/* Schmaler Bildschirm (auch 400 % Zoom): Text oben, Tasten darunter */
	@media (max-width: 480px) {
		.steuerung p {
			order: -1;
			flex-basis: 100%;
		}
		.steuerung .taste {
			flex: 1;
		}
	}

	/* ===== Die Schritte ===== */
	.schritte {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
		align-content: start;
	}
	@media (min-width: 1024px) and (min-height: 600px) {
		.schritte {
			gap: 0;
		}
		.schritt {
			display: flex;
			align-items: center;
			min-height: 78vh;
		}
		.schritt:first-child {
			min-height: 60vh;
			align-items: flex-start;
		}
	}
	.schritt > div {
		width: 100%;
		transition:
			border-color 0.4s,
			box-shadow 0.4s;
	}
	/* Der aktive Schritt bekommt den Fokus-Ring als Rahmen. Form statt nur Farbe: der Ring ist dick. */
	.schritt.aktiv > div {
		border-color: var(--color-text);
		box-shadow: 0 0 0 6px var(--color-fokus);
	}
	.nummer {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 1.1rem;
		color: var(--color-text-leise);
	}

	/* ===== Das Fenster (Bild einer Website) ===== */
	.fenster {
		position: relative;
		overflow: hidden;
		container-type: inline-size;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		background: #ffffff;
		color: #0c0a09;
		box-shadow: var(--schatten-2);
	}
	.leiste {
		display: flex;
		align-items: center;
		gap: 1.4cqi;
		padding: 2cqi 2.6cqi;
		border-bottom: 2px solid #e4e4ef;
		background: #f1efec;
		font-size: 2.3cqi;
		color: #44403c;
	}
	.leiste i {
		width: 2cqi;
		height: 2cqi;
		border-radius: 50%;
		background: #d0d0e0;
	}
	.leiste span {
		margin-left: 2cqi;
		padding: 0.6cqi 2cqi;
		border-radius: var(--radius-pille);
		background: #ffffff;
	}
	.seite {
		display: grid;
		grid-template-columns: 31% 1fr;
		gap: 4cqi;
		padding: 4cqi 4.5cqi 5cqi;
	}
	.plakat-box {
		position: relative;
	}
	.plakat-box img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 4;
		object-fit: cover;
		object-position: bottom;
		border-radius: 1.6cqi;
	}

	/* Was der Screenreader beim Bild sagt */
	.blase {
		position: absolute;
		left: -1.5cqi;
		right: -1.5cqi;
		bottom: -2cqi;
		display: flex;
		align-items: flex-start;
		gap: 1cqi;
		padding: 1.4cqi 1.8cqi;
		border-radius: 1.4cqi;
		background: #0c0a09;
		color: #ffffff;
		font-size: 2.1cqi;
		font-weight: 700;
		line-height: 1.3;
		box-shadow: 0 0 0 0.6cqi #ff9b9b;
		transition: box-shadow 0.5s;
	}
	.blase svg {
		flex-shrink: 0;
		width: 3cqi;
		height: 3cqi;
	}
	.alt-gut {
		display: none;
	}
	.s3 .blase {
		box-shadow: 0 0 0 0.6cqi var(--color-signal);
	}
	.s3 .alt-schlecht {
		display: none;
	}
	.s3 .alt-gut {
		display: inline;
	}

	.info {
		display: flex;
		flex-direction: column;
		gap: 1.8cqi;
		min-width: 0;
	}
	/* Stufe 0: hellgrau und winzig */
	.m-titel {
		font-weight: 800;
		font-size: 3cqi;
		line-height: 1.1;
		color: #c4c4d0;
	}
	.m-text {
		font-size: 2.1cqi;
		color: #c9c9d4;
	}
	.m-input {
		position: relative;
		display: block;
		height: 6.4cqi;
		border-radius: 1.2cqi;
		border: 1px solid #e2e2ea;
		font-size: 2.2cqi;
	}
	.m-platz,
	.m-wert {
		position: absolute;
		left: 2cqi;
		top: 50%;
		transform: translateY(-50%);
	}
	.m-platz {
		color: #cfcfd8;
	}
	.m-wert {
		opacity: 0;
		color: #0c0a09;
	}
	.email .m-input {
		border-color: #e05252;
	}
	.m-label,
	.m-fehler {
		display: grid;
		grid-template-rows: 0fr;
	}
	.m-label > span,
	.m-fehler > span {
		overflow: hidden;
	}
	.m-label {
		font-weight: 800;
		font-size: 2.4cqi;
	}
	.m-fehler {
		font-weight: 700;
		font-size: 2.2cqi;
		color: #b3261e;
	}
	.m-fehler b {
		display: inline-grid;
		place-items: center;
		width: 3cqi;
		height: 3cqi;
		margin-right: 0.6cqi;
		border-radius: 50%;
		background: #b3261e;
		color: #ffffff;
		font-size: 2cqi;
	}
	.m-knopf {
		align-self: flex-start;
		font-size: 2.2cqi;
		color: #c0c0cc;
		text-decoration: underline;
	}

	/* Stufe 1: Kontrast */
	.s1 .m-titel {
		color: #0c0a09;
	}
	.s1 .m-text,
	.s1 .m-platz {
		color: #44403c;
	}
	.s1 .m-input {
		border-color: #44403c;
		border-width: 2px;
	}
	.s1.fenster .email .m-input {
		border-color: #b3261e;
	}
	.s1 .m-knopf {
		color: #0c0a09;
	}
	/* Stufe 2: Größe */
	.s2 .m-titel {
		font-size: 4.7cqi;
	}
	.s2 .m-text {
		font-size: 2.8cqi;
	}
	.s2 .m-input {
		height: 7.2cqi;
		font-size: 2.8cqi;
	}
	.s2 .m-knopf {
		font-size: 2.8cqi;
	}
	.s2 .info {
		gap: 2cqi;
	}
	/* Stufe 4: Labels erscheinen, Platzhalter weg */
	.s4 .m-label {
		grid-template-rows: 1fr;
		margin-bottom: 0.6cqi;
	}
	.s4 .m-platz {
		opacity: 0;
	}
	.s4 .m-wert {
		opacity: 1;
	}
	/* Stufe 5: echte Taste und Fokus-Ring */
	.s5 .m-knopf {
		padding: 1.8cqi 4.4cqi;
		border-radius: var(--radius-pille);
		background: var(--color-ultra);
		color: #ffffff;
		font-weight: 800;
		text-decoration: none;
	}
	.f .m-input,
	.m-knopf.f {
		outline: 0.8cqi solid var(--color-signal);
		outline-offset: 0.6cqi;
		box-shadow: 0 0 0 0.5cqi #0c0a09;
	}
	/* Stufe 6: Fehlertext mit Symbol */
	.s6 .m-fehler {
		grid-template-rows: 1fr;
	}
	.s6.fenster {
		border-color: var(--color-erfolg);
		box-shadow:
			0 0 0 6px var(--color-signal),
			0 40px 80px -40px rgb(12 10 9 / 0.5);
	}

	/* Übergänge nur mit Bewegung */
	@media (prefers-reduced-motion: no-preference) {
		.m-titel,
		.m-text,
		.m-input,
		.m-knopf,
		.m-platz,
		.m-wert,
		.m-label,
		.m-fehler,
		.info {
			transition:
				color 0.6s,
				font-size 0.7s cubic-bezier(0.2, 0.8, 0.2, 1),
				height 0.7s cubic-bezier(0.2, 0.8, 0.2, 1),
				gap 0.7s,
				opacity 0.4s,
				grid-template-rows 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
				background-color 0.5s,
				padding 0.5s,
				border-color 0.6s,
				outline-color 0.3s;
		}
		.scan {
			position: absolute;
			inset: 0 auto 0 0;
			width: 18%;
			background: linear-gradient(90deg, transparent, rgb(242 193 78 / 0.75), transparent);
			mix-blend-mode: multiply;
			pointer-events: none;
			animation: scannen 0.9s cubic-bezier(0.5, 0, 0.3, 1) forwards;
		}
		.pflaster {
			animation: aufploppen 0.5s cubic-bezier(0.3, 1.5, 0.5, 1) both;
		}
	}
	@keyframes scannen {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(560%);
		}
	}
	@keyframes aufploppen {
		from {
			opacity: 0;
			transform: translateY(1rem) scale(0.9);
		}
	}
	.pflaster {
		position: absolute;
		right: 2cqi;
		top: 1.2cqi;
		padding: 1.2cqi 2.6cqi;
		border-radius: var(--radius-pille);
		background: var(--color-signal);
		border: 2px solid #0c0a09;
		color: #0c0a09;
		font-size: 2.2cqi;
		font-weight: 800;
	}

	@media (forced-colors: active) {
		.fenster,
		.blase,
		.pflaster {
			border: 2px solid CanvasText;
		}
	}
</style>
