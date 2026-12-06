// Liest den HTML-Code eines Bausteins live aus der Seite und rückt ihn ein.
// So stimmt der Code immer mit dem überein, was der Browser wirklich hat.
// Weggelassen werden: class, style, data-* (nur Design oder intern) und die Pfade in SVG-Bildern.

const LEER = new Set(['input', 'img', 'br', 'hr', 'source']);
const SVG_KINDER = new Set(['title', 'desc']);

function attribute(el) {
	return [...el.attributes]
		.filter((a) => a.name !== 'class' && a.name !== 'style' && !a.name.startsWith('data-'))
		.map((a) => (a.value === '' ? ` ${a.name}` : ` ${a.name}="${a.value}"`))
		.join('');
}

const text = (knoten) => knoten.data.replace(/\s+/g, ' ').trim();

/** @param {Element | null} wurzel */
export function htmlCode(wurzel) {
	if (!wurzel) return '';
	const zeilen = [];

	function gehe(el, tiefe) {
		const ein = '  '.repeat(tiefe);
		const tag = el.localName;
		const anfang = `<${tag}${attribute(el)}>`;
		if (LEER.has(tag)) {
			zeilen.push(ein + anfang);
			return;
		}
		// Kinder ohne Kommentare und ohne leeren Text
		let kinder = [...el.childNodes].filter(
			(k) => k.nodeType === Node.ELEMENT_NODE || (k.nodeType === Node.TEXT_NODE && text(k))
		);
		if (tag === 'svg') kinder = kinder.filter((k) => SVG_KINDER.has(k.localName));
		const nurText = kinder.every((k) => k.nodeType === Node.TEXT_NODE);
		if (nurText) {
			const inhalt = kinder.map(text).join(' ');
			const ende = tag === 'svg' && !inhalt && !kinder.length ? '…' : inhalt;
			zeilen.push(`${ein}${anfang}${ende}</${tag}>`);
			return;
		}
		zeilen.push(ein + anfang);
		for (const k of kinder) {
			if (k.nodeType === Node.TEXT_NODE) zeilen.push(`${ein}  ${text(k)}`);
			else gehe(k, tiefe + 1);
		}
		if (tag === 'svg') zeilen.push(`${ein}  …`);
		zeilen.push(`${ein}</${tag}>`);
	}

	for (const k of wurzel.children) gehe(k, 0);
	return zeilen.join('\n');
}
