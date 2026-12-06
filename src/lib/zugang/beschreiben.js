// Was ein Screenreader ungefähr über ein Element sagt: Name, Rolle, Zustand und Beschreibung.
// Rolle und Name rechnet labor/zugang.js aus (vereinfachtes accname). Die Wörter kommen aus dem Wörterbuch.
// Benutzt von: Screenreader-Visualizer, Screenreader-Simulator und der Spielwiese.

import { t } from '#lib/i18n';
import { rolleVon, nameVon, textAus } from '#lib/labor/zugang.js';

/** Text der Elemente aus aria-describedby (der Screenreader liest ihn nach einer kurzen Pause) */
export function beschreibungVon(el) {
	const ids = el.getAttribute('aria-describedby');
	if (!ids) return '';
	return ids
		.split(/\s+/)
		.map((id) => document.getElementById(id))
		.filter(Boolean)
		.map((ziel) => textAus(ziel))
		.join(' ')
		.trim();
}

/** Teile mit Komma verbinden. Endet ein Teil schon mit . ? oder !, reicht ein Leerzeichen. */
export function verbinden(teile) {
	return teile
		.filter(Boolean)
		.reduce(
			(text, teil) => (text ? `${text}${/[.?!:]$/.test(text) ? ' ' : ', '}${teil}` : teil),
			''
		);
}

/** Kommt man mit der Tab-Taste hin? */
export function mitTabErreichbar(el) {
	if (!el || el.disabled || el.closest('[inert]')) return false;
	return el.tabIndex >= 0;
}

/**
 * @param {Element} el
 * @param {{ mitBeschreibung?: boolean }} [optionen]
 */
export function beschreiben(el, { mitBeschreibung = false } = {}) {
	const rolle = rolleVon(el);
	const { name, quelle } = nameVon(el);
	const R = t('visualizer.rollen');
	const Z = t('visualizer.zustaende');
	const ebene = Number(el.getAttribute('aria-level')) || Number(el.localName.slice(1)) || 2;
	// Ohne Rolle (zum Beispiel ein div) bleibt die Rolle leer. Der Visualizer schreibt dann "Gruppe".
	const rolleText =
		rolle === 'heading' ? t('visualizer.ebene', { n: ebene }) : rolle ? (R[rolle] ?? R.group) : '';
	const a = (attr) => el.getAttribute(attr);
	const z = [];
	if (rolle === 'checkbox')
		z.push(el.checked || a('aria-checked') === 'true' ? Z.markiert : Z.nichtMarkiert);
	if (rolle === 'radio' || rolle === 'option' || rolle === 'tab')
		z.push(
			el.checked || a('aria-checked') === 'true' || a('aria-selected') === 'true'
				? Z.ausgewaehlt
				: Z.nichtAusgewaehlt
		);
	if (rolle === 'switch') z.push(a('aria-checked') === 'true' ? Z.an : Z.aus);
	if (a('aria-pressed')) z.push(a('aria-pressed') === 'true' ? Z.gedrueckt : Z.nichtGedrueckt);
	if (a('aria-expanded')) z.push(a('aria-expanded') === 'true' ? Z.erweitert : Z.reduziert);
	if (el.localName === 'summary') z.push(el.parentElement?.open ? Z.erweitert : Z.reduziert);
	if (a('aria-current')) z.push(Z.aktuell);
	if (el.disabled || a('aria-disabled') === 'true') z.push(Z.abgeblendet);
	if (el.required || a('aria-required') === 'true') z.push(Z.erforderlich);
	if (a('aria-invalid') === 'true') z.push(Z.ungueltig);
	if (rolle === 'slider') z.push(a('aria-valuetext') || el.value);
	const beschreibung = mitBeschreibung ? beschreibungVon(el) : '';
	return {
		rolleRoh: rolle,
		rolle: rolleText,
		name,
		quelle,
		zustaende: z,
		beschreibung,
		sprechtext: verbinden([name, rolleText, ...z, beschreibung])
	};
}
