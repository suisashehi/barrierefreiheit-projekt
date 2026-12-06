// Farben umrechnen und den Kontrast nach WCAG 2.2 berechnen.

let leinwand;
const speicher = new Map();

/**
 * Wandelt jede CSS-Farbe in [r, g, b, a] um.
 * Tailwind 4 liefert oft oklch(...). Das rechnen wir nicht selbst um:
 * Der Browser malt die Farbe auf ein 1x1-Canvas und wir lesen das Pixel aus.
 */
export function zuRgb(farbe) {
	if (speicher.has(farbe)) return speicher.get(farbe);

	let ergebnis;
	const treffer = farbe.match(
		/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/
	);
	if (treffer) {
		const [, r, g, b, a] = treffer;
		let alpha = 1;
		if (a) alpha = a.endsWith('%') ? parseFloat(a) / 100 : parseFloat(a);
		ergebnis = [Number(r), Number(g), Number(b), alpha];
	} else {
		leinwand ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
		leinwand.clearRect(0, 0, 1, 1);
		leinwand.fillStyle = '#000';
		leinwand.fillStyle = farbe;
		leinwand.fillRect(0, 0, 1, 1);
		const [r, g, b, a] = leinwand.getImageData(0, 0, 1, 1).data;
		ergebnis = [r, g, b, a / 255];
	}

	speicher.set(farbe, ergebnis);
	return ergebnis;
}

/** "#ffd21f" -> [255, 210, 31, 1] */
export function hexZuRgb(hex) {
	let h = hex.replace('#', '').trim();
	if (h.length === 3) h = [...h].map((z) => z + z).join('');
	if (!/^[0-9a-f]{6}$/i.test(h)) return null;
	return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
}

/** Legt eine halb durchsichtige Farbe über eine andere (Alpha-Blending). */
export function mischen(vorne, hinten) {
	const a = vorne[3];
	return [0, 1, 2].map((i) => vorne[i] * a + hinten[i] * (1 - a)).concat(1);
}

/** Relative Helligkeit nach WCAG: 0 ist schwarz, 1 ist weiß. */
export function luminanz([r, g, b]) {
	const kanal = (wert) => {
		const c = wert / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	};
	return 0.2126 * kanal(r) + 0.7152 * kanal(g) + 0.0722 * kanal(b);
}

/** Kontrastverhältnis zwischen 1 (gleich) und 21 (schwarz auf weiß). */
export function kontrast(a, b) {
	const hell = Math.max(luminanz(a), luminanz(b));
	const dunkel = Math.min(luminanz(a), luminanz(b));
	return (hell + 0.05) / (dunkel + 0.05);
}

/**
 * Sucht die Hintergrundfarbe hinter einem Element.
 * Wir gehen im DOM nach oben, bis wir eine volle Farbe finden.
 * Bei Bildern oder Verläufen geben wir null zurück: Das können wir nicht sicher messen.
 */
export function hintergrundVon(el) {
	const schichten = [];
	for (let e = el; e; e = e.parentElement) {
		const stil = getComputedStyle(e);
		if (stil.backgroundImage && stil.backgroundImage !== 'none') return null;
		const farbe = zuRgb(stil.backgroundColor);
		if (farbe[3] > 0) {
			schichten.push(farbe);
			if (farbe[3] >= 1) break;
		}
	}
	let ergebnis = [255, 255, 255, 1];
	for (let i = schichten.length - 1; i >= 0; i--) ergebnis = mischen(schichten[i], ergebnis);
	return ergebnis;
}

/** Multipliziert die opacity vom Element und allen Eltern. */
export function deckkraftVon(el) {
	let wert = 1;
	for (let e = el; e; e = e.parentElement) wert *= Number(getComputedStyle(e).opacity);
	return wert;
}
