// Prüft die vier Wörterbücher: gleiche Schlüssel, gleiche Typen, gleiche Listenlängen,
// gleiche Platzhalter ({n}, {name} ...) und keine leeren Texte (außer erlaubten).
// Aufruf: node tools/i18n-pruefen.mjs
import de from '../src/lib/i18n/de.js';
import en from '../src/lib/i18n/en.js';
import fr from '../src/lib/i18n/fr.js';
import sq from '../src/lib/i18n/sq.js';

// Diese Texte dürfen in einer Sprache leer sein (Hinweis nur für andere Sprachen nötig)
const DARF_LEER = ['labor.sprachHinweis', 'warum.zitat.uebersetzung', 'labor.versionen[1].warnung'];
// Hier darf die Länge abweichen: Die Überschrift hat in jeder Sprache andere Wörter pro Zeile
// Hier darf jede Sprache eigene Längen haben (Zeilen vom Startsatz, goldene Wörter im Manifest)
const FREIE_LAENGE = ['held.zeilen', 'manifest.gold'];
const fehler = [];
const platzhalter = (s) =>
	[...s.matchAll(/\{(\w+)\}/g)]
		.map((m) => m[1])
		.sort()
		.join(',');

function vergleichen(a, b, pfad, sprache) {
	const typA = Array.isArray(a) ? 'array' : typeof a;
	const typB = Array.isArray(b) ? 'array' : typeof b;
	if (typA !== typB) return fehler.push(`${sprache}: ${pfad} ist ${typB}, erwartet ${typA}`);
	if (typA === 'array') {
		const frei = FREIE_LAENGE.some((f) => pfad.replace(/^\./, '').startsWith(f));
		if (a.length !== b.length && !frei)
			fehler.push(`${sprache}: ${pfad} hat ${b.length} Einträge, erwartet ${a.length}`);
		a.forEach((x, i) => b[i] !== undefined && vergleichen(x, b[i], `${pfad}[${i}]`, sprache));
	} else if (typA === 'object') {
		for (const k of Object.keys(a)) {
			if (!(k in b)) fehler.push(`${sprache}: ${pfad}.${k} fehlt`);
			else vergleichen(a[k], b[k], `${pfad}.${k}`, sprache);
		}
		for (const k of Object.keys(b))
			if (!(k in a)) fehler.push(`${sprache}: ${pfad}.${k} gibt es nur hier`);
	} else if (typA === 'string') {
		if (platzhalter(a) !== platzhalter(b))
			fehler.push(`${sprache}: ${pfad} Platzhalter {${platzhalter(b)}} statt {${platzhalter(a)}}`);
		const kurz = pfad.replace(/^\./, '');
		if (!b.trim() && !DARF_LEER.includes(kurz)) fehler.push(`${sprache}: ${pfad} ist leer`);
	}
}

for (const [name, dict] of [
	['en', en],
	['sq', sq],
	['fr', fr]
])
	vergleichen(de, dict, '', name);

// Gedankenstriche und doppelte Bindestriche sind in den Texten nicht erwünscht
function durchsuchen(o, pfad, sprache) {
	if (typeof o === 'string') {
		if (/[—–]|--/.test(o)) fehler.push(`${sprache}: ${pfad} enthält einen Gedankenstrich`);
	} else if (o && typeof o === 'object') {
		for (const [k, v] of Object.entries(o)) durchsuchen(v, `${pfad}.${k}`, sprache);
	}
}
for (const [name, dict] of [
	['de', de],
	['en', en],
	['sq', sq],
	['fr', fr]
])
	durchsuchen(dict, '', name);

if (fehler.length) {
	console.log(fehler.join('\n'));
	console.log(`\n${fehler.length} Probleme gefunden.`);
	process.exit(1);
}
const zaehlen = (o) =>
	typeof o === 'string' ? 1 : Object.values(o).reduce((s, v) => s + zaehlen(v), 0);
console.log(
	`Alles gut: ${zaehlen(de)} Texte pro Sprache, Deutsch, Englisch, Albanisch und Französisch passen zusammen.`
);
