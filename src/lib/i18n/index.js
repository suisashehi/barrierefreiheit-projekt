// Übersetzungen ohne Bibliothek.
// Die Sprache steht in der Adresse (/, /en, /sq, /fr). page.params.lang ist reaktiv:
// Wechselt die Adresse, zeigen alle Texte sofort die neue Sprache.
import { page } from '$app/state';
import { resolve } from '$app/paths';
import de from './de.js';
import en from './en.js';
import fr from './fr.js';
import sq from './sq.js';

export const SPRACHEN = [
	{ code: 'de', name: 'Deutsch', kurz: 'DE' },
	{ code: 'en', name: 'English', kurz: 'EN' },
	{ code: 'sq', name: 'Shqip', kurz: 'SQ' },
	{ code: 'fr', name: 'Français', kurz: 'FR' }
];

export const TEXTE = { de, en, fr, sq };

/** Aktuelle Sprache: aus der Adresse, sonst Deutsch (auch im Kino-Labor) */
export function sprache() {
	const lang = page.params?.lang;
	return lang && TEXTE[lang] ? lang : 'de';
}

function suchen(quelle, pfad) {
	return pfad.split('.').reduce((teil, schluessel) => teil?.[schluessel], quelle);
}

/**
 * Text holen: t('held.cta1') oder mit Platzhaltern t('reparatur.punkte', { n: 19 }).
 * Fehlt ein Text, nehmen wir Deutsch und melden es in der Konsole (das Prüfskript findet das vorher).
 */
export function t(schluessel, werte) {
	let text = suchen(TEXTE[sprache()], schluessel);
	if (text === undefined) {
		console.warn(`Fehlender Text (${sprache()}): ${schluessel}`);
		text = suchen(de, schluessel) ?? schluessel;
	}
	if (typeof text === 'string' && werte) {
		text = text.replace(/\{(\w+)\}/g, (_, k) => (k in werte ? String(werte[k]) : `{${k}}`));
	}
	return text;
}

// Manche Browser kennen nicht jede Sprache (Chrome und Edge haben keine albanischen Zahlenformate).
// Dann nehmen wir ein Format mit denselben Regeln: Albanisch schreibt 95,9 wie Deutsch.
const ERSATZ = { 'sq-AL': 'de-DE' };
function zahlenSprache(locale) {
	try {
		return Intl.NumberFormat.supportedLocalesOf([locale]).length
			? locale
			: (ERSATZ[locale] ?? locale);
	} catch {
		return locale;
	}
}

/** Zahl im Format der Sprache: 95,9 (de, fr, sq) oder 95.9 (en) */
export function zahl(wert, nachkomma = 0) {
	return wert.toLocaleString(zahlenSprache(t('meta.locale')), {
		minimumFractionDigits: nachkomma,
		maximumFractionDigits: nachkomma
	});
}

/** Datum mit Monatsnamen aus dem Wörterbuch: "28. Juni 2025", "28 qershor 2025" */
export function datum(iso) {
	const [j, m, tag] = iso.split('-').map(Number);
	return t('meta.datum', { t: tag, m: t('meta.monate')[m - 1], j });
}

/** Monat und Jahr: "Dezember 2026", "dhjetor 2026" */
export function monatJahr(iso) {
	const [j, m] = iso.split('-').map(Number);
	return `${t('meta.monate')[m - 1]} ${j}`;
}

/** Adresse der Startseite in einer Sprache */
export function startseite(code) {
	return code === 'de' ? resolve('/') : resolve('/[[lang=sprache]]', { lang: code });
}
