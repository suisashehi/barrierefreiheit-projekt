// Baut eine Liste wie im "Lesemodus" eines Screenreaders (NVDA, JAWS, VoiceOver).
// Der Screenreader geht von oben nach unten durch den Accessibility Tree
// und sagt bei jedem Element: Name, Rolle, Zustand.

import { rolleVon, nameVon, textAus } from './zugang.js';

// So heißen die Rollen ungefähr in VoiceOver auf Deutsch.
export const ROLLEN_DEUTSCH = {
	link: 'Link',
	button: 'Taste',
	textbox: 'Textfeld',
	checkbox: 'Markierungsfeld',
	radio: 'Optionstaste',
	combobox: 'Auswahlmenü',
	slider: 'Schieberegler',
	switch: 'Schalter',
	img: 'Bild',
	heading: 'Überschrift',
	navigation: 'Navigation',
	main: 'Hauptbereich',
	banner: 'Banner',
	contentinfo: 'Fußzeile',
	complementary: 'Ergänzung',
	region: 'Bereich',
	form: 'Formular',
	search: 'Suche',
	list: 'Liste',
	grid: 'Raster',
	group: 'Gruppe',
	dialog: 'Dialog',
	status: 'Status',
	alert: 'Warnung',
	tab: 'Tab',
	tablist: 'Tab-Liste'
};

// Diese Rollen sind "Blätter": Der Screenreader liest sie als Ganzes und geht nicht hinein.
const BLATT = new Set([
	'link',
	'button',
	'textbox',
	'checkbox',
	'radio',
	'combobox',
	'slider',
	'switch',
	'img',
	'heading',
	'tab'
]);
// Diese Rollen kündigt der Screenreader an und liest dann den Inhalt.
const BEHAELTER = new Set([
	'navigation',
	'main',
	'banner',
	'contentinfo',
	'complementary',
	'region',
	'form',
	'search',
	'list',
	'grid',
	'group',
	'dialog'
]);
export const LANDMARKS = new Set([
	'navigation',
	'main',
	'banner',
	'contentinfo',
	'complementary',
	'region',
	'form',
	'search'
]);
// Diese Rollen brauchen unbedingt einen Namen.
const NAME_PFLICHT = new Set(['link', 'button', 'textbox', 'checkbox', 'radio', 'combobox', 'img']);

function istVersteckt(el) {
	if (el.getAttribute('aria-hidden') === 'true' || el.hidden || el.inert) return true;
	const stil = getComputedStyle(el);
	return stil.display === 'none' || stil.visibility === 'hidden';
}

/** Zustände wie "markiert", "gedrückt", "erforderlich" */
function zustaendeVon(el, rolle) {
	const z = [];
	if (rolle === 'checkbox')
		z.push(
			el.checked || el.getAttribute('aria-checked') === 'true' ? 'markiert' : 'nicht markiert'
		);
	if (rolle === 'radio')
		z.push(
			el.checked || el.getAttribute('aria-checked') === 'true' ? 'ausgewählt' : 'nicht ausgewählt'
		);
	const gedrueckt = el.getAttribute('aria-pressed');
	if (gedrueckt) z.push(gedrueckt === 'true' ? 'ausgewählt' : 'nicht ausgewählt');
	const offen = el.getAttribute('aria-expanded');
	if (offen) z.push(offen === 'true' ? 'erweitert' : 'reduziert');
	if (el.getAttribute('aria-current')) z.push('aktuell');
	if (el.disabled || el.getAttribute('aria-disabled') === 'true') z.push('abgeblendet');
	if (el.required || el.getAttribute('aria-required') === 'true') z.push('erforderlich');
	if (el.getAttribute('aria-invalid') === 'true') z.push('ungültige Eingabe');
	if (rolle === 'list') z.push(`${el.querySelectorAll(':scope > li').length} Einträge`);
	return z;
}

export function eintragFuer(el, rolle) {
	let { name, quelle } = nameVon(el);
	let problem = null;

	// Bild ohne alt: echte Screenreader lesen dann den Dateinamen vor.
	if (rolle === 'img' && el.localName === 'img' && !el.hasAttribute('alt')) {
		name = el.getAttribute('src')?.split('/').pop() ?? '';
		quelle = 'dateiname';
		problem = 'Kein alt-Text. Der Screenreader liest den Dateinamen.';
	} else if (NAME_PFLICHT.has(rolle) && !name) {
		problem = 'Kein Name. Man hört nur die Rolle.';
	} else if (quelle === 'placeholder') {
		problem = 'Name kommt nur aus dem Platzhalter.';
	}

	const ebene =
		rolle === 'heading'
			? Number(el.getAttribute('aria-level')) || Number(el.localName.slice(1)) || 2
			: null;
	const rolleText = ebene ? `Überschrift Ebene ${ebene}` : (ROLLEN_DEUTSCH[rolle] ?? rolle);
	const zustaende = zustaendeVon(el, rolle);

	return {
		art: LANDMARKS.has(rolle) ? 'landmark' : rolle,
		rolle,
		rolleText,
		name,
		quelle,
		ebene,
		zustaende,
		problem,
		el,
		// So ungefähr klingt es: "Programm, Link" oder "Sitzplatz wählen, Überschrift Ebene 2"
		sprechtext: [name, rolleText, ...zustaende].filter(Boolean).join(', ')
	};
}

/** Liest den Bereich root von oben nach unten und gibt alle Einträge zurück. */
export function lesebaum(root) {
	const eintraege = [];

	function besuche(knoten) {
		for (const kind of knoten.childNodes) {
			if (kind.nodeType === Node.TEXT_NODE) {
				const text = kind.data.replace(/\s+/g, ' ').trim();
				if (text) {
					eintraege.push({
						art: 'text',
						rolle: null,
						rolleText: 'Text',
						name: text,
						zustaende: [],
						problem: null,
						el: kind.parentElement,
						sprechtext: text
					});
				}
				continue;
			}
			if (kind.nodeType !== Node.ELEMENT_NODE || istVersteckt(kind)) continue;

			const rolle = rolleVon(kind);
			if (rolle && BLATT.has(rolle)) {
				eintraege.push(eintragFuer(kind, rolle));
				continue;
			}
			if (rolle && BEHAELTER.has(rolle)) eintraege.push(eintragFuer(kind, rolle));
			besuche(kind);
		}
	}

	besuche(root);
	return eintraege;
}

/**
 * Was ein Screenreader sagt, wenn ein Element den Fokus bekommt.
 * Wird vom Bildschirmvorhang benutzt.
 */
export function ansageFuer(el) {
	const rolle = rolleVon(el);
	if (rolle) return eintragFuer(el, rolle);
	const text = textAus(el);
	return {
		rolleText: 'Gruppe',
		name: text,
		zustaende: [],
		problem: null,
		el,
		sprechtext: text || 'Gruppe'
	};
}
