<!--
  Das Manifest: ein Text über Teilhabe und Selbstbestimmung, Wort für Wort ins Licht geholt.
  Beim Scrollen bleibt der Text stehen (sticky), und die Wörter werden nacheinander hell.
  Die wichtigsten Wörter leuchten golden. Ein Lichtkegel wandert mit.
  Barrierefreiheit:
  - Der ganze Text steht für Screenreader als normaler Absatz da (sr-only). Die einzelnen Wörter
    sind aria-hidden, sonst lesen manche Screenreader Wort für Wort.
  - Nur opacity und transform. Ein einziger Wert (--p) wird pro Bild gesetzt, den Rest rechnet CSS.
  - Ohne Bewegung oder bei reduzierter Bewegung: kein Kleben, kein Scroll-Effekt, alles sofort hell.
  - Das Scrollen bleibt ganz normal. Nichts hält die Seite fest.
-->
<script>
	import { t } from '#lib/i18n';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';

	const saetze = t('manifest.saetze');
	const gold = new Set(t('manifest.gold'));
	// Alle Wörter mit laufender Nummer. Ein Satz pro Zeile.
	let n = 0;
	const zeilen = saetze.map((satz) =>
		satz
			.split(' ')
			.map((wort) => ({ wort, i: n++, gold: gold.has(wort.replace(/[.,!?:;«»„“”]/g, '')) }))
	);
	const ANZAHL = n;

	let abschnitt = $state();
	let textEl = $state();
	// Kleben nur, wenn der ganze Text in den Bildschirm passt (sonst würde etwas abgeschnitten)
	let passt = $state(true);
	const bewegt = $derived(einstellungen.bewegungErlaubt && passt);

	$effect(() => {
		if (!textEl) return;
		const messen = () => (passt = textEl.offsetHeight + 150 <= innerHeight);
		const beobachter = new ResizeObserver(messen);
		beobachter.observe(textEl);
		addEventListener('resize', messen);
		messen();
		return () => {
			beobachter.disconnect();
			removeEventListener('resize', messen);
		};
	});

	$effect(() => {
		if (!abschnitt || !bewegt) return;
		let rahmen = 0;
		const rechnen = () => {
			rahmen = 0;
			const r = abschnitt.getBoundingClientRect();
			const weg = r.height - innerHeight;
			const p = weg > 0 ? Math.min(1, Math.max(0, -r.top / weg)) : 1;
			abschnitt.style.setProperty('--p', p.toFixed(4));
		};
		const bald = () => {
			if (!rahmen) rahmen = requestAnimationFrame(rechnen);
		};
		rechnen();
		addEventListener('scroll', bald, { passive: true });
		addEventListener('resize', bald);
		return () => {
			cancelAnimationFrame(rahmen);
			removeEventListener('scroll', bald);
			removeEventListener('resize', bald);
			abschnitt.style.removeProperty('--p');
		};
	});
</script>

<section
	id="manifest"
	bind:this={abschnitt}
	class="manifest feld-tusche bogen"
	class:bewegt
	aria-labelledby="manifest-titel"
	style:--n={ANZAHL}
>
	<div class="buehne">
		<span class="kegel-rahmen deko" aria-hidden="true"><span class="kegel"></span></span>
		<div class="mx-auto w-full max-w-[96rem] px-5 sm:px-8" bind:this={textEl}>
			<h2 id="manifest-titel" class="kopfzeile">{t('manifest.titel')}</h2>
			<p class="sr-only">{saetze.join(' ')}</p>
			<p class="text" aria-hidden="true">
				{#each zeilen as zeile, z (z)}
					<span class="satz">
						{#each zeile as w (w.i)}
							<span class="w" class:gold={w.gold} style:--i={w.i}>{w.wort}</span>
						{/each}
					</span>
				{/each}
			</p>
			<p class="unterschrift">{t('manifest.unterschrift')}</p>
		</div>
	</div>
</section>

<style>
	.manifest {
		--p: 1;
	}
	/* Mit Bewegung: 260 % Bildschirmhöhe zum Scrollen, der Text klebt in der Mitte */
	.manifest.bewegt {
		height: 260vh;
	}
	/* Kein overflow: hidden hier, damit nie Text abgeschnitten wird (zum Beispiel mit mehr Textabstand) */
	.buehne {
		position: relative;
		display: flex;
		align-items: center;
		min-height: 100vh;
		padding-block: 7rem;
	}
	.kegel-rahmen {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}
	.bewegt .buehne {
		position: sticky;
		top: 0;
		height: 100vh;
		padding-block: 4.5rem 3rem;
	}
	.kopfzeile {
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--color-akzent);
	}
	.text {
		margin-top: 1.5rem;
		max-width: 62rem;
		font-family: var(--font-plakat);
		font-weight: 500;
		font-size: clamp(1.8rem, 3.4vw, 3.4rem);
		line-height: 1.12;
		letter-spacing: -0.03em;
		text-wrap: pretty;
	}
	/* Abstand als Rand: Zwischen den Wort-Kästchen darf die Zeile trotzdem umbrechen */
	.w {
		display: inline-block;
		margin-right: 0.24em;
	}
	/* Die goldenen Wörter: Farbe und fetter Schnitt (Syne hat keine Kursive, eine falsche wäre schief) */
	.w.gold {
		color: var(--color-akzent);
		font-weight: 800;
	}
	/*
	  Wort i wird hell, wenn der Fortschritt p über (i + 1) / Anzahl liegt.
	  Vorher ist es zu 16 % sichtbar, also da, aber noch im Dunkeln. Dazu gleitet es ein Stück nach oben.
	*/
	.bewegt .w {
		--hell: clamp(0, calc(var(--p) * var(--n) * 1.18 - var(--i)), 1);
		opacity: calc(0.16 + 0.84 * var(--hell));
		transform: translateY(calc((1 - var(--hell)) * 0.18em));
	}
	.unterschrift {
		margin-top: 2.5rem;
		font-size: 1.15rem;
		color: var(--color-text-leise);
	}
	.bewegt .unterschrift {
		opacity: clamp(0, calc(var(--p) * 3 - 2.2), 1);
	}
	/* Ein großer Lichtkegel wandert mit dem Fortschritt von links unten nach rechts oben */
	.kegel {
		position: absolute;
		left: 0;
		top: 0;
		width: 70rem;
		height: 70rem;
		margin: -35rem 0 0 -35rem;
		border-radius: 50%;
		background: radial-gradient(
			circle,
			rgb(242 193 78 / 0.16),
			rgb(242 193 78 / 0.05) 40%,
			transparent 66%
		);
		transform: translate(calc(15vw + var(--p) * 70vw), calc(85vh - var(--p) * 60vh));
		pointer-events: none;
	}
	:global(html[data-kontrast='hoch']) .w.gold {
		color: #ffe600;
	}
</style>
