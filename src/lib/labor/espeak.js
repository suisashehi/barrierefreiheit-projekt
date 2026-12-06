// eSpeak NG direkt im Browser (WebAssembly). Nur mit den Daten für Albanisch (static/espeak, 1,5 MB).
//
// Warum: Chrome und Safari haben auf vielen Geräten keine albanische Stimme.
// Dann nimmt der Browser seine Standard-Stimme (oft Englisch) und liest Albanisch mit englischer Aussprache.
// eSpeak NG spricht echtes Albanisch. Es ist auch die Standard-Stimme im Screenreader NVDA.
// Hat das Gerät eine eigene albanische Stimme (zum Beispiel Microsoft Edge: Anila, Ilir), nehmen wir die.
//
// Geladen wird eSpeak erst beim ersten Vorlesen auf Albanisch, nicht beim Öffnen der Seite.
import { asset } from '$app/paths';

const SPRACHEN = new Set(['sq']);
let modul = null;
let laut = null; // das gerade spielende Stück
let ton = null; // AudioContext, erst nach einem Klick oder Tastendruck

/** Kann eSpeak diese Sprache in diesem Browser sprechen? */
export function espeakKann(sprache) {
	return SPRACHEN.has(sprache) && typeof window !== 'undefined' && 'AudioContext' in window;
}

function laden() {
	modul ??= (async () => {
		const adresse = (datei) => new URL(asset(`/espeak/${datei}`), location.href).href;
		const { default: erstellen } = await import(/* @vite-ignore */ adresse('espeak-ng-sq.js'));
		// Das Datenpaket (nur Albanisch) heißt espeak-ng.data und liegt neben der .js-Datei
		const m = await erstellen();
		const stimme = new m.eSpeakNGWorker();
		stimme.set_voice('sq');
		return stimme;
	})().catch((fehler) => {
		modul = null;
		throw fehler;
	});
	return modul;
}

/** Text in Töne umwandeln: Int16-Stücke mit 22 050 Hz */
async function synthese(text, tempo) {
	const stimme = await laden();
	stimme.set_rate(Math.round(Math.min(450, Math.max(80, 175 * tempo))));
	const teile = [];
	stimme.synthesize(text, (stueck) => {
		if (stueck?.length) teile.push(stueck);
		return false;
	});
	const laenge = teile.reduce((summe, t) => summe + t.length, 0);
	const daten = new Float32Array(laenge);
	let stelle = 0;
	for (const t of teile) {
		for (let i = 0; i < t.length; i++) daten[stelle + i] = t[i] / 32768;
		stelle += t.length;
	}
	return { daten, rate: stimme.get_samplerate() };
}

/**
 * Spricht einen Text mit eSpeak. Ergebnis wie bei sprich(): true = zu Ende gesprochen, false = abgebrochen oder Fehler.
 */
export async function espeakSprechen(text, tempo = 1, sprache = 'sq') {
	if (!espeakKann(sprache)) return false;
	try {
		ton ??= new AudioContext();
		if (ton.state === 'suspended') await ton.resume();
		const { daten, rate } = await synthese(text, tempo);
		if (!daten.length) return false;
		const puffer = ton.createBuffer(1, daten.length, rate);
		puffer.copyToChannel(daten, 0);
		espeakStill();
		const quelle = ton.createBufferSource();
		quelle.buffer = puffer;
		quelle.connect(ton.destination);
		return await new Promise((fertig) => {
			quelle.fertig = fertig;
			quelle.onended = () => {
				if (laut === quelle) laut = null;
				fertig(!quelle.abgebrochen);
			};
			laut = quelle;
			quelle.start();
		});
	} catch {
		return false;
	}
}

/** Sofort aufhören (Pause, Stopp, nächster Absatz) */
export function espeakStill() {
	if (!laut) return;
	laut.abgebrochen = true;
	try {
		laut.stop();
	} catch {
		laut.fertig?.(false);
	}
	laut = null;
}

/** Schon im Hintergrund laden, damit der erste Satz schneller kommt */
export function espeakVorladen() {
	laden().catch(() => {});
}
