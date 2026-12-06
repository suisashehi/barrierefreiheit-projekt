<!--
  Live-Kontrast-Checker nach WCAG 2.2 (1.4.3, 1.4.6, 1.4.11).
  - Zwei Farben: per Farbwähler oder als Hex-Code. Ungültige Codes bekommen eine klare Fehlermeldung.
  - 5 Prüfungen mit Symbol UND Wort (nicht nur Farbe).
  - Fällt eine Stufe durch, rechnet der Checker eine ähnliche Textfarbe aus, die besteht.
  - Der Screenreader hört das Ergebnis kurz nach der letzten Änderung (nicht bei jedem Tastendruck).
  - Wir runden nach unten: 4,499 zeigt 4,49 und fällt durch. So steht es in den WCAG.
-->
<script>
	import { t, zahl } from '#lib/i18n';
	import { enthuellen } from '#lib/zugang/bewegung.js';
	import { ansagen } from '#lib/zugang/ansage.svelte.js';
	import { kontrast, hexZuRgb } from '#lib/labor/farbe.js';
	import Titel from './Titel.svelte';

	// Start: das Gold, das UI UX Pro Max zuerst vorgeschlagen hat, auf Papier. AA besteht, AAA nicht.
	// So sieht man gleich einen Vorschlag. Darum nutzt Punkto für Text das dunklere Gold #6E4604.
	let vorne = $state('#a16207');
	let hinten = $state('#fafaf9');
	// Was im Textfeld steht (darf beim Tippen kurz ungültig sein)
	let vorneText = $state('#A16207');
	let hintenText = $state('#FAFAF9');

	const gueltig = (hex) => /^#?[0-9a-f]{6}$/i.test(hex.trim());
	const normal = (hex) => `#${hex.trim().replace('#', '').toLowerCase()}`;

	const wert = $derived(kontrast(hexZuRgb(vorne), hexZuRgb(hinten)));
	const abgerundet = $derived(Math.floor(wert * 100) / 100);
	const stufen = $derived(
		t('kontrast.stufen').map(([id, name, mindestens]) => ({
			id,
			name,
			mindestens,
			ok: wert >= mindestens
		}))
	);
	const aa = $derived(wert >= 4.5);
	const aaa = $derived(wert >= 7);

	/*
	  Vorschlag: Wir mischen die Textfarbe Schritt für Schritt mit Schwarz oder Weiß,
	  bis sie das Ziel erreicht. Der Farbton bleibt ungefähr gleich.
	*/
	function hex([r, g, b]) {
		return `#${[r, g, b].map((k) => Math.round(k).toString(16).padStart(2, '0')).join('')}`;
	}
	function suchen(ziel) {
		const f = hexZuRgb(vorne);
		const h = hexZuRgb(hinten);
		const richtungen = [
			[0, 0, 0],
			[255, 255, 255]
		].sort((a, b) => kontrast(b, h) - kontrast(a, h));
		for (const ende of richtungen) {
			if (kontrast(ende, h) < ziel) continue;
			for (let s = 1; s <= 100; s++) {
				const neu = f.slice(0, 3).map((k, i) => k + ((ende[i] - k) * s) / 100);
				const farbe = hex(neu);
				const k = kontrast(hexZuRgb(farbe), h);
				if (k >= ziel + 0.02) return { farbe, wert: k };
			}
		}
		return null;
	}
	const vorschlag = $derived.by(() => {
		if (!aa) {
			const v = suchen(4.5);
			return v && { ...v, stufe: 'AA' };
		}
		if (!aaa) {
			const v = suchen(7);
			return v && { ...v, stufe: 'AAA' };
		}
		return null;
	});

	function setzen(welche, hexWert) {
		const n = normal(hexWert);
		if (welche === 'vorne') {
			vorne = n;
			vorneText = n.toUpperCase();
		} else {
			hinten = n;
			hintenText = n.toUpperCase();
		}
	}
	function tippen(welche, text) {
		if (welche === 'vorne') vorneText = text;
		else hintenText = text;
		if (gueltig(text)) {
			if (welche === 'vorne') vorne = normal(text);
			else hinten = normal(text);
		}
	}
	function tauschen() {
		const a = vorne;
		setzen('vorne', hinten);
		setzen('hinten', a);
	}

	// Ansage: kurz nach der letzten Änderung, damit der Screenreader nicht bei jedem Zeichen redet
	let erster = true;
	$effect(() => {
		const text = t('kontrast.ansage', {
			wert: zahl(abgerundet, 2),
			aa: aa ? t('kontrast.aaBestanden') : t('kontrast.aaNicht'),
			aaa: aaa ? t('kontrast.aaaBestanden') : t('kontrast.aaaNicht')
		});
		if (erster) {
			erster = false;
			return;
		}
		const uhr = setTimeout(() => ansagen(text), 700);
		return () => clearTimeout(uhr);
	});
</script>

{#snippet farbfeld(welche, name, farbe, text)}
	{@const falsch = !gueltig(text)}
	<div class="farbfeld">
		<label for="kc-{welche}" class="text-lg font-extrabold">{name}</label>
		<div class="mt-2 flex gap-2">
			<input
				type="color"
				class="waehler"
				{@attach (el) => {
					// Wert per Code setzen: Als Attribut meldet Chrome beim Hydrieren eine Warnung
					el.value = farbe;
				}}
				aria-label="{name}: {t('kontrast.waehler')}"
				oninput={(e) => setzen(welche, e.currentTarget.value)}
			/>
			<input
				id="kc-{welche}"
				type="text"
				class="hex"
				value={text}
				maxlength="7"
				autocomplete="off"
				spellcheck="false"
				aria-invalid={falsch}
				aria-describedby="kc-{welche}-hinweis{falsch ? ` kc-${welche}-fehler` : ''}"
				oninput={(e) => tippen(welche, e.currentTarget.value)}
				onblur={() => !falsch && setzen(welche, text)}
			/>
		</div>
		<p id="kc-{welche}-hinweis" class="mt-1 text-sm text-text-leise">{t('kontrast.hexHinweis')}</p>
		{#if falsch}
			<p id="kc-{welche}-fehler" class="fehler">
				<span aria-hidden="true">!</span>
				{t('kontrast.ungueltig')}
			</p>
		{/if}
	</div>
{/snippet}

<section id="kontrast" class="feld-papier bogen" aria-labelledby="kontrast-titel">
	<div class="mx-auto max-w-[96rem] px-5 py-24 sm:px-8 lg:py-32">
		<h2 id="kontrast-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('kontrast.titel')} />
		</h2>
		<p class="vorspann">{t('kontrast.vorspann')}</p>

		<div class="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
			<!-- Eingabe -->
			<div class="min-w-0">
				<div class="eingabe">
					{@render farbfeld('vorne', t('kontrast.textfarbe'), vorne, vorneText)}
					{@render farbfeld('hinten', t('kontrast.hintergrund'), hinten, hintenText)}
					<button type="button" class="taste self-start" onclick={tauschen}>
						<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
							<path
								d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4m4 4H7"
								fill="none"
								stroke="currentColor"
								stroke-width="2.2"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						{t('kontrast.tauschen')}
					</button>
				</div>

				<h3 class="mt-10 text-lg font-extrabold">{t('kontrast.beispiele')}</h3>
				<ul class="beispiele mt-3">
					{#each t('kontrast.presets') as [name, f, h] (name)}
						<li>
							<button
								type="button"
								class="beispiel"
								onclick={() => {
									setzen('vorne', f);
									setzen('hinten', h);
								}}
							>
								<span class="muster" style:color={f} style:background={h} aria-hidden="true"></span>
								{name}
							</button>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Ergebnis -->
			<div class="min-w-0">
				<!--
				  Vorschau in den Farben der Nutzerin. Oft mit Absicht zu wenig Kontrast.
				  Darum ist sie nur Bild (aria-hidden, Text als CSS-Inhalt). Der Wert steht für alle als Text darunter.
				-->
				<div class="vorschau" style:color={vorne} style:background={hinten} aria-hidden="true">
					<p class="verhaeltnis plakat">
						<span data-text={zahl(abgerundet, 2)}></span><span class="zu" data-text=":1"></span>
					</p>
					<p class="mt-4 max-w-[36ch] text-base" data-text={t('kontrast.normal')}></p>
					<p class="mt-2 text-2xl font-extrabold" data-text={t('kontrast.gross')}></p>
					<span class="probe-taste" style:border-color={vorne} data-text={t('kontrast.taste')}
					></span>
				</div>

				<h3 class="mt-8 text-lg font-extrabold">
					{t('kontrast.ergebnis')}:
					<span class="tabular-nums">{zahl(abgerundet, 2)} : 1</span>
				</h3>
				<!-- Große Abzeichen: Symbol UND Wort, nicht nur Farbe -->
				<p class="abzeichen mt-3">
					{#each [['AA', aa], ['AAA', aaa]] as [stufe, ok] (stufe)}
						<span class:ok>
							<span class="stufe">{stufe}</span>
							<span aria-hidden="true">{ok ? '✓' : '✕'}</span>
							<span class="wort">{ok ? t('kontrast.bestanden') : t('kontrast.nicht')}</span>
						</span>
					{/each}
				</p>
				<ul class="stufen mt-3">
					{#each stufen as s (s.id)}
						<li class:ok={s.ok}>
							<span class="zeichen" aria-hidden="true">{s.ok ? '✓' : '✕'}</span>
							<span class="min-w-0 flex-1">
								<span class="block font-extrabold">{s.name}</span>
								<span class="block text-sm text-text-leise">
									{zahl(s.mindestens, 1)} : 1
								</span>
							</span>
							<span class="urteil">{s.ok ? t('kontrast.bestanden') : t('kontrast.nicht')}</span>
						</li>
					{/each}
				</ul>

				{#if vorschlag}
					<div class="vorschlag">
						<span
							class="muster gross"
							style:color={vorschlag.farbe}
							style:background={hinten}
							aria-hidden="true"
						></span>
						<div class="min-w-0 flex-1">
							<h4 class="font-extrabold">{t('kontrast.vorschlagTitel')}</h4>
							<p>
								{t('kontrast.vorschlag', {
									stufe: vorschlag.stufe,
									farbe: vorschlag.farbe.toUpperCase(),
									wert: zahl(Math.floor(vorschlag.wert * 100) / 100, 2)
								})}
							</p>
						</div>
						<button
							type="button"
							class="taste voll"
							onclick={() => {
								setzen('vorne', vorschlag.farbe);
								ansagen(t('kontrast.uebernommen'));
							}}
						>
							{t('kontrast.uebernehmen')}
						</button>
					</div>
				{:else if aaa}
					<p class="mt-6 text-lg font-extrabold text-erfolg">
						<span aria-hidden="true">✓</span>
						{t('kontrast.allesGut')}
					</p>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	.eingabe {
		display: grid;
		gap: 1.5rem;
	}
	.waehler {
		flex-shrink: 0;
		width: 3.5rem;
		height: 3.5rem;
		padding: 0.25rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		cursor: pointer;
	}
	.waehler::-webkit-color-swatch-wrapper {
		padding: 0;
	}
	.waehler::-webkit-color-swatch {
		border: none;
		border-radius: var(--radius-s);
	}
	.waehler::-moz-color-swatch {
		border: none;
		border-radius: var(--radius-s);
	}
	.hex {
		min-width: 0;
		flex: 1;
		max-width: 12rem;
		min-height: 3.5rem;
		padding: 0 1rem;
		border-radius: var(--radius-s);
		border: 1px solid var(--color-rand-stark);
		background: var(--color-grund);
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: 1.2rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	.hex[aria-invalid='true'] {
		border: 2px solid var(--color-warnung);
	}
	.fehler {
		display: flex;
		gap: 0.5rem;
		margin-top: 0.4rem;
		color: var(--color-warnung);
		font-weight: 700;
	}
	.fehler span {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 1.4rem;
		height: 1.4rem;
		border-radius: var(--radius-pille);
		background: var(--color-warnung);
		color: var(--color-grund);
		font-weight: 700;
	}

	.beispiele {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 12.5rem), 1fr));
		gap: 0.5rem;
	}
	.beispiel {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		width: 100%;
		min-height: 3.25rem;
		padding: 0.35rem 0.9rem 0.35rem 0.35rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-weight: 700;
		text-align: left;
		transition: background-color 0.2s;
	}
	.beispiel:hover {
		background: var(--color-akzent-zart);
	}
	.muster {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-weight: 700;
		forced-color-adjust: none;
	}
	/* "Aa" als CSS-Inhalt: Es ist nur ein Farbmuster (manche absichtlich mit schlechtem Kontrast) */
	.muster::before {
		content: 'Aa';
	}
	.muster.gross {
		width: 3.5rem;
		height: 3.5rem;
		font-size: 1.3rem;
	}

	/* Die Vorschau in den Farben der Nutzerin. Darum hier keine Theme-Farben. */
	.vorschau {
		position: relative;
		padding: clamp(1.5rem, 4vw, 2.75rem);
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-2);
		forced-color-adjust: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.vorschau {
			transition:
				color 0.25s,
				background-color 0.25s;
		}
	}
	.vorschau [data-text]::before {
		content: attr(data-text);
	}
	.verhaeltnis {
		font-size: clamp(3.4rem, 10vw, 7.5rem);
		line-height: 0.95;
		font-variant-numeric: tabular-nums;
	}
	.zu {
		margin-left: 0.08em;
		font-size: 0.5em;
	}
	.probe-taste {
		display: inline-block;
		margin-top: 1.1rem;
		padding: 0.6rem 1.4rem;
		border-radius: var(--radius-pille);
		border: 2px solid;
		font-weight: 800;
	}

	.abzeichen {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	.abzeichen > span {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.45rem 1rem 0.45rem 0.5rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-warnung);
		color: var(--color-warnung);
		font-weight: 800;
	}
	.abzeichen .stufe {
		padding: 0.15rem 0.6rem;
		border-radius: var(--radius-pille);
		background: var(--color-warnung);
		color: var(--color-grund);
		font-family: var(--font-mono);
		font-weight: 700;
	}
	.abzeichen > span.ok {
		border-color: var(--color-erfolg);
		color: var(--color-erfolg);
	}
	.abzeichen > span.ok .stufe {
		background: var(--color-erfolg);
	}
	.stufen {
		display: grid;
		gap: 0.5rem;
	}
	.stufen li {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding: 0.6rem 0.9rem 0.6rem 0.6rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand);
		background: var(--color-flaeche);
	}
	.stufen .zeichen {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: var(--radius-pille);
		border: 2px solid var(--color-warnung);
		color: var(--color-warnung);
		font-weight: 700;
	}
	.stufen li.ok .zeichen {
		border-color: var(--color-erfolg);
		background: var(--color-erfolg);
		color: var(--color-grund);
	}
	.urteil {
		flex-shrink: 0;
		font-weight: 800;
		color: var(--color-warnung);
	}
	.ok .urteil {
		color: var(--color-erfolg);
	}
	@media (max-width: 30rem) {
		.stufen li {
			flex-wrap: wrap;
		}
		.urteil {
			width: 100%;
			padding-left: 3.05rem;
		}
	}

	.vorschlag {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
		margin-top: 1.5rem;
		padding: 1.1rem;
		border-radius: var(--radius-l);
		border: 2px dashed var(--color-akzent);
	}
</style>
