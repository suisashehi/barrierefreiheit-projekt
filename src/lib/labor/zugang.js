// Ein kleiner Nachbau vom Accessibility Tree.
// Der Browser baut aus dem DOM einen Baum mit Rolle, Name und Zustand.
// Screenreader lesen nur diesen Baum, nicht das Design.
// Wir berechnen hier eine vereinfachte Version davon (nach der W3C-Regel "accname").

/** Ist das Element für Screenreader versteckt? */
export function versteckt(el) {
	if (el.closest('[aria-hidden="true"], [hidden], [inert]')) return true;
	if (el.checkVisibility) return !el.checkVisibility({ visibilityProperty: true });
	return getComputedStyle(el).display === 'none';
}

/** Ist das Element auf dem Bildschirm zu sehen? */
export function sichtbar(el) {
	if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true })) return false;
	return el.getClientRects().length > 0;
}

/** Visuell versteckt mit "sr-only" (1 x 1 Pixel), aber für Screenreader da. */
export function nurFuerScreenreader(el) {
	const r = el.getBoundingClientRect();
	return r.width <= 1 && r.height <= 1;
}

/** Hat das Element einen Namen über aria-label oder aria-labelledby? */
function hatAriaName(el) {
	return Boolean(el.getAttribute('aria-label')?.trim() || el.getAttribute('aria-labelledby'));
}

/** Die Rolle eines Elements. Native HTML-Elemente bringen ihre Rolle selbst mit. */
export function rolleVon(el) {
	const explizit = el.getAttribute('role')?.trim().split(/\s+/)[0];
	if (explizit === 'presentation' || explizit === 'none') return null;
	if (explizit) return explizit;

	const tag = el.localName;
	if (/^h[1-6]$/.test(tag)) return 'heading';
	switch (tag) {
		case 'a':
			return el.hasAttribute('href') ? 'link' : null;
		case 'button':
		case 'summary':
			return 'button';
		case 'input': {
			const typ = (el.getAttribute('type') || 'text').toLowerCase();
			if (['button', 'submit', 'reset', 'image'].includes(typ)) return 'button';
			if (typ === 'checkbox') return 'checkbox';
			if (typ === 'radio') return 'radio';
			if (typ === 'range') return 'slider';
			if (typ === 'hidden') return null;
			return 'textbox';
		}
		case 'textarea':
			return 'textbox';
		case 'select':
			return 'combobox';
		case 'img':
			// alt="" heißt: Deko-Bild. Der Screenreader überspringt es.
			return el.getAttribute('alt') === '' ? null : 'img';
		case 'nav':
			return 'navigation';
		case 'main':
			return 'main';
		case 'header':
			return el.closest('article, aside, main, nav, section') ? null : 'banner';
		case 'footer':
			return el.closest('article, aside, main, nav, section') ? null : 'contentinfo';
		case 'aside':
			return 'complementary';
		case 'section':
			return hatAriaName(el) ? 'region' : null;
		case 'form':
			return hatAriaName(el) ? 'form' : null;
		case 'ul':
		case 'ol':
			return 'list';
		case 'li':
			return 'listitem';
		case 'fieldset':
			return 'group';
		case 'dialog':
			return 'dialog';
		case 'table':
			return 'table';
		case 'output':
			return 'status';
	}
	return null;
}

// Bei diesen Rollen kommt der Name aus dem Inhalt (dem Text im Element).
const NAME_AUS_INHALT = new Set([
	'button',
	'link',
	'heading',
	'checkbox',
	'radio',
	'switch',
	'tab',
	'menuitem',
	'option',
	'cell',
	'gridcell',
	'rowheader',
	'columnheader',
	'tooltip',
	'treeitem'
]);

/** Sammelt den lesbaren Text in einem Element, so wie ein Screenreader ihn hört. */
export function textAus(el, ausser = null) {
	let text = '';
	for (const kind of el.childNodes) {
		if (kind.nodeType === Node.TEXT_NODE) {
			text += kind.data;
			continue;
		}
		if (kind.nodeType !== Node.ELEMENT_NODE || kind === ausser) continue;
		if (kind.getAttribute('aria-hidden') === 'true' || kind.hidden) continue;
		const stil = getComputedStyle(kind);
		if (stil.display === 'none' || stil.visibility === 'hidden') continue;

		let teil;
		if (kind.getAttribute('aria-label')?.trim()) teil = kind.getAttribute('aria-label');
		else if (kind.localName === 'img') teil = kind.getAttribute('alt') ?? '';
		else if (['input', 'select', 'textarea'].includes(kind.localName)) teil = '';
		else teil = textAus(kind, ausser);

		// Block-Elemente trennen wir mit Leerzeichen, Inline-Elemente nicht.
		text += stil.display.startsWith('inline') ? teil : ` ${teil} `;
	}
	return text.replace(/\s+/g, ' ').trim();
}

/**
 * Der "zugängliche Name" eines Elements und woher er kommt.
 * Reihenfolge wie im Browser: aria-labelledby, aria-label, label/alt/legend, Inhalt, title, placeholder.
 */
export function nameVon(el) {
	const ids = el.getAttribute('aria-labelledby');
	if (ids) {
		const text = ids
			.split(/\s+/)
			.map((id) => document.getElementById(id))
			.filter(Boolean)
			.map((ziel) => textAus(ziel))
			.join(' ')
			.trim();
		if (text) return { name: text, quelle: 'aria-labelledby' };
	}

	const ariaLabel = el.getAttribute('aria-label')?.trim();
	if (ariaLabel) return { name: ariaLabel, quelle: 'aria-label' };

	const tag = el.localName;
	if (tag === 'input' && ['button', 'submit', 'reset'].includes(el.type)) {
		const wert = el.value || (el.type === 'submit' ? 'Senden' : '');
		if (wert) return { name: wert, quelle: 'value' };
	}
	if (['input', 'select', 'textarea'].includes(tag) && el.labels?.length) {
		const text = [...el.labels]
			.map((label) => textAus(label, el))
			.join(' ')
			.trim();
		if (text) return { name: text, quelle: 'label' };
	}
	if (tag === 'img' && el.hasAttribute('alt')) {
		return { name: el.getAttribute('alt').trim(), quelle: 'alt' };
	}
	if (tag === 'fieldset') {
		const legende = el.querySelector(':scope > legend');
		if (legende) return { name: textAus(legende), quelle: 'legend' };
	}

	const rolle = rolleVon(el);
	if (NAME_AUS_INHALT.has(rolle)) {
		const text = textAus(el);
		if (text) return { name: text, quelle: 'inhalt' };
	}

	const titel = el.getAttribute('title')?.trim();
	if (titel) return { name: titel, quelle: 'title' };

	const platzhalter = el.getAttribute('placeholder')?.trim();
	if (platzhalter) return { name: platzhalter, quelle: 'placeholder' };

	return { name: '', quelle: null };
}

/** Kurze Beschreibung eines Elements für den Prüfbericht, z. B. <div class="karte"> "Nachtzug ..." */
export function beschreibe(el) {
	// Die automatischen Klassen von Svelte (svelte-abc123) lassen wir weg.
	const klassen = [...el.classList].filter((k) => !k.startsWith('svelte-')).slice(0, 2);
	const klasse = klassen.length ? `.${klassen.join('.')}` : '';
	let text = textAus(el) || el.getAttribute('src')?.split('/').pop() || '';
	if (text.length > 40) text = text.slice(0, 38) + '…';
	return { tag: `<${el.localName}${klasse}>`, text };
}
