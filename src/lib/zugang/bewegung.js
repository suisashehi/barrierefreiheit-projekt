// Kleine Svelte-Attachments für Bewegung. Alle prüfen vorher, ob Bewegung erlaubt ist.

import { einstellungen } from './einstellungen.svelte.js';

/**
 * Beim Sprachwechsel wird die Seite neu gebaut (Sprachwahl setzt html.sprachwechsel).
 * Dann blendet nichts ein zweites Mal ein: Man hat die Seite ja schon gesehen. Sonst flackert alles kurz.
 */
export const neuAufbau = () =>
	typeof document !== 'undefined' && document.documentElement.classList.contains('sprachwechsel');

/**
 * Scroll-Reveal: Das Element blendet ein, sobald es in den Bildschirm kommt.
 * verzoegerung = Stagger in Millisekunden (für Elemente nacheinander).
 * Ohne JavaScript oder ohne Bewegung ist alles sofort sichtbar.
 */
export function erscheinen(verzoegerung = 0) {
	return (el) => {
		if (!einstellungen.bewegungErlaubt || neuAufbau()) return;
		el.classList.add('erscheint');
		el.style.setProperty('--verzoegerung', `${verzoegerung}ms`);

		const beobachter = new IntersectionObserver(
			([eintrag]) => {
				if (!eintrag.isIntersecting) return;
				el.classList.add('sichtbar');
				beobachter.disconnect();
			},
			{ threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
		);
		beobachter.observe(el);

		// Wer mit Tab hineinkommt, soll nicht auf eine unsichtbare Karte schauen.
		const fokus = () => el.classList.add('sichtbar');
		el.addEventListener('focusin', fokus);

		return () => {
			beobachter.disconnect();
			el.removeEventListener('focusin', fokus);
		};
	};
}

/**
 * Überschrift steigt aus einer Maske auf, sobald sie in den Bildschirm kommt (CSS-Klassen .maske und .offen).
 * Ohne Bewegung passiert nichts: Die Überschrift ist einfach da.
 */
export function enthuellen(el) {
	if (!einstellungen.bewegungErlaubt || neuAufbau()) return;
	el.classList.add('maske');
	const beobachter = new IntersectionObserver(
		([eintrag]) => {
			if (!eintrag.isIntersecting) return;
			el.classList.add('offen');
			beobachter.disconnect();
		},
		{ rootMargin: '0px 0px -12% 0px' }
	);
	// Wir beobachten das Elternelement: Chrome rechnet den clip-path mit ein, die Maske selbst hat am Anfang keine Fläche.
	beobachter.observe(el.parentElement ?? el);
	return () => beobachter.disconnect();
}

/**
 * Gestaffelter Auftritt: Die Kinder eines Containers gleiten nacheinander herein (Intersection Observer).
 * - Was beim Laden schon im Bild ist, wird nie versteckt (kein Aufblitzen).
 * - Ohne Bewegung, ohne JavaScript und beim Drucken ist alles sofort da (CSS in layout.css).
 * - Kommt der Tastatur-Fokus hinein, ist sofort alles sichtbar.
 */
export function gestaffelt(el) {
	if (!einstellungen.bewegungErlaubt || neuAufbau()) return;
	const r = el.getBoundingClientRect();
	if (r.top < innerHeight * 0.92 && r.bottom > 0) return;
	const kinder = [...el.children];
	kinder.forEach((k, i) => {
		k.classList.add('staffel');
		k.style.setProperty('--staffel', `${Math.min(i, 8) * 70}ms`);
	});
	const zeigen = () => {
		kinder.forEach((k) => k.classList.add('da'));
		beobachter.disconnect();
	};
	const beobachter = new IntersectionObserver(([e]) => e.isIntersecting && zeigen(), {
		rootMargin: '0px 0px -8% 0px'
	});
	beobachter.observe(el);
	el.addEventListener('focusin', zeigen);
	return () => {
		beobachter.disconnect();
		el.removeEventListener('focusin', zeigen);
	};
}

/**
 * Lichtschiene unter Tabs: Ein goldener Balken gleitet unter den gewählten Tab.
 * Nur Deko (aria-hidden): Der gewählte Tab ist schon durch Fläche und aria-selected klar.
 * Nur transform (Grafikkarte): Der Balken ist 1 Pixel breit und wird auf die Tab-Breite gestreckt.
 * Folgt aria-selected (MutationObserver) und jeder Größen-Änderung (ResizeObserver, Schrift, Zoom).
 * Ohne Bewegung springt er ohne Gleiten (CSS in layout.css).
 */
export function lichtschiene(liste) {
	const schiene = document.createElement('span');
	schiene.className = 'lichtschiene';
	schiene.setAttribute('aria-hidden', 'true');
	liste.style.position ||= 'relative';
	liste.append(schiene);
	let rahmen = 0;
	const setzen = () => {
		rahmen = 0;
		const tab = liste.querySelector('[role="tab"][aria-selected="true"]');
		if (!tab) return;
		const a = liste.getBoundingClientRect();
		const b = tab.getBoundingClientRect();
		schiene.style.transform = `translate(${b.left - a.left}px, ${b.bottom - a.top + 5}px) scaleX(${b.width})`;
		// Erst nach dem ersten Setzen gleiten (sonst fliegt der Balken beim Laden von links herein)
		if (!schiene.classList.contains('bereit'))
			requestAnimationFrame(() => schiene.classList.add('bereit'));
	};
	const bald = () => (rahmen ||= requestAnimationFrame(setzen));
	const aenderung = new MutationObserver(bald);
	aenderung.observe(liste, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
	const groesse = new ResizeObserver(bald);
	groesse.observe(liste);
	setzen();
	return () => {
		cancelAnimationFrame(rahmen);
		aenderung.disconnect();
		groesse.disconnect();
		schiene.remove();
	};
}

/**
 * Magnet-Effekt: Die Taste bekommt data-magnet. Die Feder dazu läuft global (lichtEffekte unten),
 * für alle wichtigen Tasten der Seite gleich.
 */
export function magnet(el) {
	el.dataset.magnet = '';
	return () => delete el.dataset.magnet;
}

/**
 * 3D-Kippen: Die Karte neigt sich leicht zur Maus, ein Lichtfleck folgt dem Zeiger.
 * Nur mit feiner Maus und nur mit Bewegung. Tastatur und Touch sehen eine ruhige Karte.
 */
export function kippen(el) {
	if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
	let rahmen = 0;
	const bewegen = (e) => {
		if (!einstellungen.bewegungErlaubt) return;
		const r = el.getBoundingClientRect();
		const x = (e.clientX - r.left) / r.width - 0.5;
		const y = (e.clientY - r.top) / r.height - 0.5;
		cancelAnimationFrame(rahmen);
		rahmen = requestAnimationFrame(() => {
			el.style.transform = `perspective(1400px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
			el.style.setProperty('--glanz-x', `${(x + 0.5) * 100}%`);
			el.style.setProperty('--glanz-y', `${(y + 0.5) * 100}%`);
			el.classList.add('gekippt');
		});
	};
	const zurueck = () => {
		cancelAnimationFrame(rahmen);
		el.style.transform = '';
		el.classList.remove('gekippt');
	};
	el.addEventListener('pointermove', bewegen);
	el.addEventListener('pointerleave', zurueck);
	return () => {
		zurueck();
		el.removeEventListener('pointermove', bewegen);
		el.removeEventListener('pointerleave', zurueck);
	};
}

// ===================================================================================
// Globale Licht-Effekte (einmal pro Seite, siehe Lichteffekte.svelte)
// Alles nur mit transform und opacity. Nichts davon trägt Inhalt: Es ist Deko.
// Ohne Bewegung (Cockpit oder System) passiert nichts.
// ===================================================================================

const feineMaus = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let letzterPunkt = null;

/** Wo hat jemand zuletzt geklickt oder getippt? Für die Licht-Welle beim Moduswechsel. */
export function punktMerken(e) {
	if (e && 'clientX' in e && (e.clientX || e.clientY)) {
		letzterPunkt = { x: e.clientX, y: e.clientY };
	} else if (document.activeElement && document.activeElement !== document.body) {
		const r = document.activeElement.getBoundingClientRect();
		letzterPunkt = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
	}
}

/**
 * Licht-Welle: ein goldener Ring, der sich vom Punkt aus ausbreitet und verblasst.
 * groesse: wie weit (Faktor).
 */
export function welle(x, y, groesse = 3.4) {
	if (!einstellungen.bewegungErlaubt) return;
	const punkt = x === undefined ? letzterPunkt : { x, y };
	if (!punkt) return;
	const el = document.createElement('span');
	el.className = 'licht-welle';
	el.setAttribute('aria-hidden', 'true');
	el.style.left = `${punkt.x}px`;
	el.style.top = `${punkt.y}px`;
	document.body.append(el);
	const animation = el.animate(
		[
			{ transform: 'scale(0.2)', opacity: 0.95 },
			{ transform: `scale(${groesse})`, opacity: 0 }
		],
		{ duration: 620, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
	);
	animation.onfinish = () => el.remove();
	animation.oncancel = () => el.remove();
}

/** Alle Licht-Effekte für die ganze Seite einschalten. Gibt eine Aufräum-Funktion zurück. */
export function lichtEffekte() {
	const fein = feineMaus();

	// 1. Lichtkegel: In dunklen Feldern und auf Kacheln folgt ein weicher goldener Schein der Maus.
	const LICHT = 'article.kachel, [data-licht], section.feld-tusche, section.feld-blau';
	let feld = null;
	let kegel = null;
	let rahmen = 0;
	let ziel = { x: 0, y: 0 };
	function kegelIn(el) {
		let schicht = el.querySelector(':scope > .lichtschicht');
		if (!schicht) {
			schicht = document.createElement('span');
			schicht.className = 'lichtschicht';
			schicht.setAttribute('aria-hidden', 'true');
			schicht.innerHTML = '<span class="lichtkegel"></span>';
			if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
			el.prepend(schicht);
		}
		return schicht.firstElementChild;
	}
	function lichtBewegen(e) {
		if (!fein || !einstellungen.bewegungErlaubt) return;
		const neu = e.target.closest?.(LICHT);
		if (neu !== feld) {
			kegel?.classList.remove('an');
			feld = neu;
			kegel = neu ? kegelIn(neu) : null;
		}
		if (!kegel) return;
		const r = feld.getBoundingClientRect();
		ziel = { x: e.clientX - r.left, y: e.clientY - r.top };
		kegel.classList.add('an');
		if (!rahmen) {
			rahmen = requestAnimationFrame(() => {
				rahmen = 0;
				kegel?.style.setProperty('transform', `translate(${ziel.x}px, ${ziel.y}px)`);
			});
		}
	}
	function lichtAus() {
		kegel?.classList.remove('an');
		feld = kegel = null;
	}

	// 2. Feder-Magnet: wichtige Tasten folgen der Maus ein Stück und federn zurück.
	const MAGNET = '.taste.voll, [data-magnet]';
	const federn = new Map();
	let federRahmen = 0;
	function federLauf() {
		federRahmen = 0;
		for (const [el, f] of federn) {
			// Feder: Kraft zum Ziel, dazu Dämpfung. Kleiner Überschwinger, dann Ruhe.
			f.vx = (f.vx + (f.zx - f.x) * 0.18) * 0.72;
			f.vy = (f.vy + (f.zy - f.y) * 0.18) * 0.72;
			f.x += f.vx;
			f.y += f.vy;
			const ruhig =
				Math.abs(f.zx - f.x) < 0.05 &&
				Math.abs(f.zy - f.y) < 0.05 &&
				Math.abs(f.vx) < 0.05 &&
				Math.abs(f.vy) < 0.05;
			if (ruhig && f.zx === 0 && f.zy === 0) {
				el.style.translate = '';
				federn.delete(el);
				continue;
			}
			el.style.translate = `${f.x.toFixed(2)}px ${f.y.toFixed(2)}px`;
		}
		if (federn.size) federRahmen = requestAnimationFrame(federLauf);
	}
	function magnetBewegen(e) {
		if (!fein || !einstellungen.bewegungErlaubt) return;
		const el = e.target.closest?.(MAGNET);
		for (const [andere, f] of federn) {
			if (andere !== el) f.zx = f.zy = 0;
		}
		if (el && !el.disabled) {
			const r = el.getBoundingClientRect();
			const f = federn.get(el) ?? { x: 0, y: 0, vx: 0, vy: 0, zx: 0, zy: 0 };
			f.zx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.22));
			f.zy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.3));
			federn.set(el, f);
		}
		if (federn.size && !federRahmen) federRahmen = requestAnimationFrame(federLauf);
	}

	// 3. Licht-Welle beim Drücken einer Taste (Maus, Touch und Tastatur)
	const WELLE = '.taste, [role="tab"], [data-welle]';
	function druecken(e) {
		punktMerken(e);
		const el = e.target.closest?.(WELLE);
		if (el && !el.disabled) welle(e.clientX, e.clientY);
	}
	function taste(e) {
		if (e.key !== 'Enter' && e.key !== ' ') {
			// Ein Tastenkürzel (zum Beispiel D für dunkel): Die Welle kommt dann aus der Mitte
			letzterPunkt = { x: innerWidth / 2, y: innerHeight / 2 };
			return;
		}
		punktMerken();
		const el = e.target.closest?.(WELLE);
		if (!el || el.disabled) return;
		const r = el.getBoundingClientRect();
		welle(r.left + r.width / 2, r.top + r.height / 2);
	}

	function bewegen(e) {
		lichtBewegen(e);
		magnetBewegen(e);
	}
	document.addEventListener('pointermove', bewegen, { passive: true });
	document.addEventListener('pointerleave', lichtAus);
	document.addEventListener('pointerdown', druecken, { passive: true });
	document.addEventListener('keydown', taste);
	return () => {
		document.removeEventListener('pointermove', bewegen);
		document.removeEventListener('pointerleave', lichtAus);
		document.removeEventListener('pointerdown', druecken);
		document.removeEventListener('keydown', taste);
		cancelAnimationFrame(rahmen);
		cancelAnimationFrame(federRahmen);
		for (const el of federn.keys()) el.style.translate = '';
	};
}
