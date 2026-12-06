// Automatischer Schnelltest: 10 Regeln, die ein Programm erkennen kann.
// Läuft auf einem ganzen Dokument: auf dieser Seite (document) oder auf eingefügtem Code (DOMParser).
// DOMParser führt keine Skripte aus und lädt keine Bilder. Darum ist das Prüfen von fremdem Code sicher.
// Vereinfacht: Der echte Name eines Elements (accname) ist komplizierter. Für einen Schnelltest reicht das.

const FOKUSSIERBAR =
	'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

/** Ist das Element versteckt? (nur über Attribute, weil eingefügter Code kein Layout hat) */
function versteckt(el) {
	if (el.closest('[hidden], [aria-hidden="true"], [inert], template, dialog:not([open])'))
		return true;
	return el.localName === 'input' && el.getAttribute('type') === 'hidden';
}

function sichtbare(doc, auswahl) {
	return [...doc.querySelectorAll(auswahl)].filter((el) => !versteckt(el));
}

/** Vereinfachter Name eines Elements: aria-labelledby, aria-label, Label, alt, Text, title */
function name(el, doc) {
	const ids = el.getAttribute('aria-labelledby');
	if (ids) {
		const text = ids
			.split(/\s+/)
			.map((id) => doc.getElementById(id)?.textContent ?? '')
			.join(' ')
			.trim();
		if (text) return text;
	}
	const label = el.getAttribute('aria-label')?.trim();
	if (label) return label;
	if (el.localName === 'img') return el.getAttribute('alt')?.trim() ?? '';
	if (['input', 'select', 'textarea'].includes(el.localName)) {
		const id = el.getAttribute('id');
		const fuer = id ? [...doc.querySelectorAll('label')].find((l) => l.htmlFor === id) : null;
		const text = (fuer ?? el.closest('label'))?.textContent.trim();
		if (text) return text;
		// Ein Platzhalter allein reicht nicht: Er verschwindet beim Tippen.
		return el.getAttribute('title')?.trim() ?? '';
	}
	const kopie = el.cloneNode(true);
	kopie.querySelectorAll('[aria-hidden="true"]').forEach((k) => k.remove());
	let text = kopie.textContent.trim();
	if (!text) text = [...kopie.querySelectorAll('img[alt]')].map((i) => i.alt.trim()).join(' ');
	if (!text)
		text = [...kopie.querySelectorAll('svg title')].map((x) => x.textContent.trim()).join(' ');
	return text.trim() || el.getAttribute('title')?.trim() || '';
}

/** Die 10 Regeln. Jede gibt die Zahl der Fehlerstellen zurück (0 = bestanden). */
const REGELN = {
	titel: (doc) => (doc.title.trim() ? 0 : 1),
	lang: (doc) => (doc.documentElement.getAttribute('lang')?.trim() ? 0 : 1),
	h1: (doc) => {
		const anzahl = sichtbare(doc, 'h1').length;
		return anzahl === 1 ? 0 : Math.max(1, Math.abs(anzahl - 1));
	},
	ebenen: (doc) => {
		let vorher = 0;
		let spruenge = 0;
		for (const h of sichtbare(doc, 'h1, h2, h3, h4, h5, h6')) {
			const ebene = Number(h.localName[1]);
			if (ebene > vorher + 1) spruenge++;
			vorher = ebene;
		}
		return spruenge;
	},
	alt: (doc) => sichtbare(doc, 'img').filter((i) => !i.hasAttribute('alt')).length,
	tasten: (doc) =>
		sichtbare(doc, 'button, [role="button"], input[type="submit"], input[type="button"]').filter(
			(b) => !(name(b, doc) || b.getAttribute('value')?.trim())
		).length,
	links: (doc) => sichtbare(doc, 'a[href]').filter((a) => !name(a, doc)).length,
	labels: (doc) =>
		sichtbare(
			doc,
			'input:not([type="submit"]):not([type="button"]):not([type="image"]), select, textarea'
		).filter((f) => !name(f, doc)).length,
	sprung: (doc) => {
		const erste = sichtbare(doc, FOKUSSIERBAR).slice(0, 3);
		return erste.some((el) => el.localName === 'a' && el.getAttribute('href')?.startsWith('#'))
			? 0
			: 1;
	},
	bereiche: (doc) => {
		const da = (tag, rolle) => doc.querySelector(`${tag}, [role="${rolle}"]`);
		return [
			da('header', 'banner'),
			da('nav', 'navigation'),
			da('main', 'main'),
			da('footer', 'contentinfo')
		].filter((x) => !x).length;
	}
};

/** Alle Regeln auf einem Dokument: [{ id, fehler }] */
export function pruefen(doc) {
	return Object.entries(REGELN).map(([id, regel]) => ({ id, fehler: regel(doc) }));
}

/** Eingefügten HTML-Code prüfen. DOMParser: keine Skripte, keine Netzwerk-Anfragen. */
export function codePruefen(html) {
	const doc = new DOMParser().parseFromString(html, 'text/html');
	return pruefen(doc);
}
