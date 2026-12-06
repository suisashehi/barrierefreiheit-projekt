<!--
  Braille-Feld: Der Hintergrund ist echter Text in Blindenschrift (der Satz aus dem Startbereich).
  Jede Zelle hat 6 Punkte (2 Spalten, 3 Reihen). Die erhabenen Punkte sind etwas heller.
  Unter der Maus (oder beim Tippen) leuchten die erhabenen Punkte gelb auf, wie beim Tasten mit dem Finger.

  Barrierefreiheit:
  - Reine Deko: aria-hidden, keine Bedienung, im hohen Kontrast und im Windows-Kontrastdesign aus.
  - Leuchten gibt es nur mit Bewegung (reduzierte Bewegung und "Animationen aus" schalten es ab).
  - Die Schleife läuft nur, solange etwas leuchtet. Danach rechnet die Seite nichts mehr.
-->
<script>
	import { onMount } from 'svelte';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';

	import { zuBraille, punkteVon } from '#lib/i18n/braille.js';

	let {
		satz = 'das web gehört allen.',
		sprache = 'de',
		farbe = '255 229 0',
		basis = '255 255 255'
	} = $props();

	// Der Satz in Blindenschrift. Ändert sich die Sprache, zeichnen wir das Feld neu.
	const zellen = $derived([...zuBraille(`${satz} `, sprache)]);

	const PUNKT = 11; // Abstand der Punkte in einer Zelle
	const ZELLE_B = 32;
	const ZELLE_H = 48;
	const RADIUS = 170; // so weit reicht der "Finger"

	let leinwand;

	onMount(() => {
		const ctx = leinwand.getContext('2d');
		const eltern = leinwand.parentElement;
		const grund = document.createElement('canvas');
		let breite = 0;
		let hoehe = 0;
		let dpr = 1;
		let erhoben = []; // nur die erhabenen Punkte: [x, y, glut]
		let maus = null;
		let schleife = 0;

		function aufbauen() {
			dpr = Math.min(2, window.devicePixelRatio || 1);
			breite = eltern.clientWidth;
			hoehe = eltern.clientHeight;
			for (const c of [leinwand, grund]) {
				c.width = Math.round(breite * dpr);
				c.height = Math.round(hoehe * dpr);
			}
			const g = grund.getContext('2d');
			g.setTransform(dpr, 0, 0, dpr, 0, 0);
			erhoben = [];
			let i = 0;
			for (let y = ZELLE_H * 0.45; y < hoehe; y += ZELLE_H) {
				for (let x = ZELLE_B * 0.45; x < breite; x += ZELLE_B) {
					const muster = punkteVon(zellen[i++ % zellen.length]);
					for (let p = 0; p < 6; p++) {
						const px = x + (p < 3 ? 0 : PUNKT);
						const py = y + (p % 3) * PUNKT;
						const hoch = (muster >> p) & 1;
						g.fillStyle = `rgb(${basis} / ${hoch ? 0.26 : 0.09})`;
						g.beginPath();
						g.arc(px, py, hoch ? 2 : 1.4, 0, Math.PI * 2);
						g.fill();
						if (hoch) erhoben.push([px, py, 0]);
					}
				}
			}
			zeichnen();
		}

		function zeichnen() {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, leinwand.width, leinwand.height);
			ctx.drawImage(grund, 0, 0);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			let aktiv = false;
			for (const p of erhoben) {
				let ziel = 0;
				if (maus) {
					const d = Math.hypot(p[0] - maus.x, p[1] - maus.y);
					if (d < RADIUS) ziel = (1 - d / RADIUS) ** 1.6;
				}
				p[2] = ziel > p[2] ? p[2] + (ziel - p[2]) * 0.35 : p[2] * 0.93;
				if (p[2] < 0.01) {
					p[2] = 0;
					continue;
				}
				aktiv = true;
				// Weicher Schein und heller Kern
				ctx.fillStyle = `rgb(${farbe} / ${p[2] * 0.22})`;
				ctx.beginPath();
				ctx.arc(p[0], p[1], 4 + p[2] * 7, 0, Math.PI * 2);
				ctx.fill();
				ctx.fillStyle = `rgb(${farbe} / ${0.35 + p[2] * 0.65})`;
				ctx.beginPath();
				ctx.arc(p[0], p[1], 2 + p[2] * 2.6, 0, Math.PI * 2);
				ctx.fill();
			}
			return aktiv;
		}

		function lauf() {
			const aktiv = zeichnen();
			schleife = aktiv || maus ? requestAnimationFrame(lauf) : 0;
		}
		function starten() {
			if (!schleife) schleife = requestAnimationFrame(lauf);
		}

		function zeiger(e) {
			if (!einstellungen.bewegungErlaubt) return;
			const r = leinwand.getBoundingClientRect();
			maus = { x: e.clientX - r.left, y: e.clientY - r.top };
			starten();
		}
		function weg() {
			maus = null;
			starten();
		}

		const beobachter = new ResizeObserver(aufbauen);
		beobachter.observe(eltern);
		eltern.addEventListener('pointermove', zeiger, { passive: true });
		eltern.addEventListener('pointerdown', zeiger, { passive: true });
		eltern.addEventListener('pointerleave', weg);
		return () => {
			cancelAnimationFrame(schleife);
			beobachter.disconnect();
			eltern.removeEventListener('pointermove', zeiger);
			eltern.removeEventListener('pointerdown', zeiger);
			eltern.removeEventListener('pointerleave', weg);
		};
	});
</script>

<canvas bind:this={leinwand} class="deko" aria-hidden="true"></canvas>

<style>
	canvas {
		position: absolute;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	@media (forced-colors: active) {
		canvas {
			display: none;
		}
	}
</style>
