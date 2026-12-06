// Sprachausgabe mit der Web Speech API. Der Browser spricht den Text selbst, ohne Server.
// Damit hören wir in der Demo, was ein Screenreader ungefähr sagen würde.
//
// Der Fehler vorher: Chrome und Edge laden ihre Stimmen erst nach dem ersten Aufruf
// (Ereignis "voiceschanged"). Beim ersten Satz war die Liste noch leer. Dann nahm der Browser
// seine Standard-Stimme, oft Englisch, und las deutschen Text mit englischer Aussprache.
// Jetzt warten wir auf die Stimmen und wählen sicher eine in der Sprache der Seite.

import { espeakKann, espeakSprechen, espeakStill } from './espeak.js';

/** Kann der Browser sprechen? Mit sprache: auch über die eingebaute eSpeak-Stimme (Albanisch). */
export function kannSprechen(sprache) {
	if (typeof window === 'undefined') return false;
	return Boolean(window.speechSynthesis) || espeakKann(sprache);
}

let geladen = null;

/** Lädt die Stimmen einmal. Manche Browser feuern "voiceschanged" nie, darum gibt es eine Zeitgrenze. */
export function stimmenLaden() {
	if (typeof window === 'undefined' || !window.speechSynthesis) return Promise.resolve([]);
	if (geladen) return geladen;
	geladen = new Promise((fertig) => {
		const jetzt = speechSynthesis.getVoices();
		if (jetzt.length) {
			fertig(jetzt);
			return;
		}
		const zeitgrenze = setTimeout(() => fertig(speechSynthesis.getVoices()), 2000);
		speechSynthesis.addEventListener(
			'voiceschanged',
			() => {
				clearTimeout(zeitgrenze);
				fertig(speechSynthesis.getVoices());
			},
			{ once: true }
		);
	});
	return geladen;
}

// Reihenfolge: natürliche Online-Stimmen klingen am besten, dann Google, dann bekannte Systemstimmen.
const BELIEBT = {
	de: [/natural|online/i, /google/i, /anna|helena|katja|hedda|petra|markus|yannick|conrad/i],
	en: [/natural|online/i, /google/i, /daniel|serena|libby|sonia|ryan|samantha|alex|zira|david/i],
	fr: [/natural|online/i, /google/i, /amélie|amelie|thomas|denise|henri|julie|paul|hortense/i],
	// Albanisch: Microsoft Edge hat Anila und Ilir (online, sehr natürlich)
	sq: [/anila|ilir/i, /natural|online/i, /google/i]
};
// Bevorzugte Region je Sprache: en-GB passt zu den Texten, fr-FR und de-DE sind am verbreitetsten
const REGION = { de: 'de-de', en: 'en-gb', fr: 'fr-fr', sq: 'sq-al' };

/** Alle Stimmen für eine Sprache, zum Auswählen im Cockpit */
export async function stimmenFuer(sprache = 'de') {
	return (await stimmenLaden()).filter((s) =>
		s.lang?.toLowerCase().replace('_', '-').startsWith(sprache)
	);
}

/** Sucht die beste Stimme für eine Sprache (de, en, fr, sq). Gibt null zurück, wenn das Gerät keine hat. */
export async function stimmeFuer(sprache = 'de') {
	const norm = (s) => s.lang?.toLowerCase().replace('_', '-') ?? '';
	const stimmen = (await stimmenLaden()).filter((s) => norm(s).startsWith(sprache));
	if (!stimmen.length) return null;
	const region = stimmen.filter((s) => norm(s) === REGION[sprache]);
	for (const liste of [region, stimmen]) {
		for (const muster of BELIEBT[sprache] ?? []) {
			const treffer = liste.find((s) => muster.test(s.name));
			if (treffer) return treffer;
		}
	}
	return region[0] ?? stimmen[0];
}

/** Alte Schreibweise, das Kino-Labor ist deutsch */
export const deutscheStimme = () => stimmeFuer('de');

/**
 * Spricht einen Text in der gewählten Sprache. Das Promise ist fertig, wenn der Satz zu Ende ist.
 * Ergebnis: true = normal zu Ende gesprochen, false = Fehler (keine Stimme, abgebrochen ...).
 */
export async function sprich(text, tempo = 1.05, sprache = 'de', wunsch = '') {
	// Eingebaute Stimme gewählt, oder das Gerät hat keine Stimme für die Sprache: eSpeak (nur Albanisch).
	// Nie eine Stimme in einer falschen Sprache: Sonst klingt Albanisch wie Englisch.
	if (espeakKann(sprache) && (wunsch === 'espeak' || !(await stimmeFuer(sprache)))) {
		return espeakSprechen(text, tempo, sprache);
	}
	if (!window.speechSynthesis) {
		await new Promise((f) => setTimeout(f, 900));
		return false;
	}
	// Hat jemand im Cockpit eine Stimme gewählt? Nur nehmen, wenn sie zur Sprache passt.
	const alle = wunsch ? await stimmenLaden() : [];
	const gewaehlt = alle.find(
		(s) => s.voiceURI === wunsch && s.lang?.toLowerCase().startsWith(sprache)
	);
	const stimme = gewaehlt ?? (await stimmeFuer(sprache));
	return new Promise((fertig) => {
		const satz = new SpeechSynthesisUtterance(text);
		// Auch ohne passende Stimme: lang setzen, dann wählt der Browser selbst eine passende, wenn er kann
		satz.lang =
			stimme?.lang ?? { de: 'de-DE', en: 'en-GB', fr: 'fr-FR', sq: 'sq-AL' }[sprache] ?? 'de-DE';
		satz.rate = tempo;
		if (stimme) satz.voice = stimme;
		// Sicherung: Manche Browser melden das Ende nie (bekannter Chrome-Fehler bei langen Sätzen).
		const sicherung = setTimeout(() => fertig(true), 2500 + (text.length * 110) / tempo);
		satz.onend = () => {
			clearTimeout(sicherung);
			fertig(true);
		};
		satz.onerror = () => {
			clearTimeout(sicherung);
			fertig(false);
		};
		speechSynthesis.speak(satz);
	});
}

export function verstummen() {
	espeakStill();
	if (typeof window !== 'undefined' && window.speechSynthesis) speechSynthesis.cancel();
}
