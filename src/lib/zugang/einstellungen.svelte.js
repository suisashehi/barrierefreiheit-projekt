// Zustand vom Barrierefreiheits-Cockpit.
// Wird im localStorage gespeichert und als data-Attribut auf <html> gesetzt (siehe layout.css).
// Dieselben Regeln stehen in src/app.html, damit sie schon vor dem ersten Zeichnen gelten.

const SCHLUESSEL = 'punkto-einstellungen';
const ALT = 'zugang-einstellungen'; // alter Name, damit gespeicherte Werte nicht verloren gehen

export const SCHRIFTGROESSEN = ['100', '115', '130', '150'];

// Schnellprofile im Cockpit: mehrere Hilfen mit einem Klick. Die Texte stehen im Wörterbuch (cockpit.profile).
export const PROFILE = {
	sehen: { schrift: '130', leseschrift: true, kontrast: true, hervorheben: true },
	lesen: { legasthenie: true, abstand: true, zeilen: 'weit', lineal: true },
	ruhe: { fokusmodus: true, bewegung: false },
	tastatur: { hervorheben: true, kuerzel: true, visualizer: true }
};
export const ZEILENABSTAENDE = ['normal', 'weit', 'sehr-weit'];

const STANDARD = {
	schema: 'system', // Farbschema: system, hell oder dunkel
	bewegung: true, // Animationen an
	kontrast: false, // hoher Kontrast aus
	schrift: '100', // 100, 115, 130 oder 150 Prozent
	abstand: false, // mehr Abstand zwischen Buchstaben und Wörtern aus
	zeilen: 'normal', // Zeilenabstand: normal, weit (1,8) oder sehr-weit (2,2)
	leseschrift: false, // Lese-Schrift (Atkinson Hyperlegible) aus
	legasthenie: false, // Legasthenie-Schrift (OpenDyslexic) aus
	fokusmodus: false, // Fokus-Modus: Deko aus, nur der aktuelle Abschnitt hell
	hervorheben: false, // Fokus und Links hervorheben aus
	lineal: false, // Leselineal aus
	visualizer: false, // Screenreader-Visualizer mit Tab-Pfad aus
	alttexte: false, // Alt-Texte an den Bildern zeigen aus
	farbsicht: 'aus', // Vorschau: aus, protan, deutan, tritan, achromat
	kuerzel: true, // Tastenkürzel an (abschaltbar, WCAG 2.1.4)
	tempo: 1, // Vorlese-Tempo
	stimme: '' // gewünschte Stimme (voiceURI), leer = automatisch die beste für die Sprache
};

/** Der nächste Behälter, der selbst scrollt (zum Beispiel das Cockpit). Ohne: null (dann scrollt die Seite). */
function scrollBehaelter(el) {
	for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
		const o = getComputedStyle(p).overflowY;
		if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
	}
	return null;
}

/**
 * Ruhiger Wechsel ohne Flackern. So fühlt sich jede Wahl im Cockpit ruhig an:
 * 1. Keine Farb-Übergänge während des Wechsels (Klasse ohne-farbwechsel, siehe layout.css).
 *    Sonst hinken einzelne Tasten und Karten ein paar Bilder hinter der Seite her: Das sieht aus wie ein Blitzen.
 *    Bewegungen (transform, opacity) laufen weiter, zum Beispiel der Knopf im Schalter.
 * 2. Was man gerade bedient (Fokus), bleibt an seiner Stelle auf dem Bildschirm, auch wenn die Schrift
 *    größer wird. Man verliert nie den Platz und klickt nicht ins Leere.
 * Früher blendete hier die ganze Seite über (View Transition). Das hielt die Seite kurz an und machte sie grau.
 */
function ruhigWechseln(aendern) {
	const html = document.documentElement;
	const fokus = document.activeElement;
	let anker = null;
	if (fokus && fokus !== document.body && fokus.isConnected) {
		const el = fokus.closest('label') ?? fokus;
		const box = scrollBehaelter(el);
		// Die Seite selbst hält ihren Platz schon (Scroll Anchoring vom Browser)
		if (box) anker = { el, box, oben: el.getBoundingClientRect().top };
	}
	html.classList.add('ohne-farbwechsel');
	aendern();
	if (anker) {
		const weg = anker.el.getBoundingClientRect().top - anker.oben;
		if (Math.abs(weg) >= 1) anker.box.scrollTop += weg;
	}
	cancelAnimationFrame(ruhigWechseln.bild);
	ruhigWechseln.bild = requestAnimationFrame(() => {
		ruhigWechseln.bild = requestAnimationFrame(() => html.classList.remove('ohne-farbwechsel'));
	});
}

const dunkelMedia = () =>
	typeof window !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

class Einstellungen {
	schema = $state(STANDARD.schema);
	bewegung = $state(STANDARD.bewegung);
	kontrast = $state(STANDARD.kontrast);
	schrift = $state(STANDARD.schrift);
	abstand = $state(STANDARD.abstand);
	zeilen = $state(STANDARD.zeilen);
	leseschrift = $state(STANDARD.leseschrift);
	legasthenie = $state(STANDARD.legasthenie);
	fokusmodus = $state(STANDARD.fokusmodus);
	hervorheben = $state(STANDARD.hervorheben);
	lineal = $state(STANDARD.lineal);
	visualizer = $state(STANDARD.visualizer);
	alttexte = $state(STANDARD.alttexte);
	farbsicht = $state(STANDARD.farbsicht);
	kuerzel = $state(STANDARD.kuerzel);
	tempo = $state(STANDARD.tempo);
	stimme = $state(STANDARD.stimme);

	/** Gespeicherte Werte laden (nur im Browser) */
	laden() {
		try {
			const gespeichert = JSON.parse(
				localStorage.getItem(SCHLUESSEL) || localStorage.getItem(ALT) || '{}'
			);
			for (const feld of Object.keys(STANDARD)) {
				if (feld in gespeichert) this[feld] = gespeichert[feld];
			}
			if (!SCHRIFTGROESSEN.includes(this.schrift)) this.schrift = STANDARD.schrift;
			if (!ZEILENABSTAENDE.includes(this.zeilen)) this.zeilen = STANDARD.zeilen;
		} catch {
			// kein localStorage: Standard bleibt
		}
	}

	/** Das Schema, das gerade wirklich gilt: "system" folgt der Einstellung im Betriebssystem. */
	get schemaJetzt() {
		if (this.schema === 'system') return dunkelMedia() ? 'dunkel' : 'hell';
		return this.schema;
	}

	#bereit = false;

	/**
	 * Werte speichern und auf <html> anwenden. Nach dem ersten Mal ruhig, ohne Flackern (ruhigWechseln).
	 * Es wird nur geschrieben, was sich geändert hat: So läuft beim Tempo oder bei der Stimme nichts neu.
	 */
	anwenden() {
		const d = document.documentElement.dataset;
		// Soll-Zustand der data-Attribute (undefined = Attribut weg)
		const soll = {
			schema: this.schemaJetzt,
			bewegung: this.bewegung ? undefined : 'aus',
			kontrast: this.kontrast ? 'hoch' : undefined,
			schrift: this.schrift === '100' ? undefined : this.schrift,
			abstand: this.abstand ? 'weit' : undefined,
			zeilen: this.zeilen === 'normal' ? undefined : this.zeilen,
			leseschrift: this.leseschrift ? 'an' : undefined,
			legasthenie: this.legasthenie ? 'an' : undefined,
			fokus: this.fokusmodus ? 'an' : undefined,
			hervorheben: this.hervorheben ? 'an' : undefined,
			farbsicht: this.farbsicht === 'aus' ? undefined : this.farbsicht
		};
		const anders = Object.keys(soll).filter((k) => d[k] !== soll[k]);
		const schreiben = () => {
			for (const k of anders) soll[k] === undefined ? delete d[k] : (d[k] = soll[k]);
		};
		if (anders.length && this.#bereit) ruhigWechseln(schreiben);
		else schreiben();
		this.#bereit = true;
		const daten = { stand: 2 };
		for (const feld of Object.keys(STANDARD)) daten[feld] = this[feld];
		try {
			localStorage.setItem(SCHLUESSEL, JSON.stringify(daten));
		} catch {
			// Speichern geht nicht, die Einstellung gilt trotzdem für diesen Besuch
		}
	}

	zuruecksetzen() {
		Object.assign(this, STANDARD);
	}

	/** Ist ein Schnellprofil gerade ganz an? */
	profilAn(id) {
		return Object.entries(PROFILE[id]).every(([feld, wert]) => this[feld] === wert);
	}

	/** Schnellprofil an (alle seine Werte) oder aus (diese Werte zurück auf Standard). Ergebnis: an? */
	profilUmschalten(id) {
		const an = !this.profilAn(id);
		for (const [feld, wert] of Object.entries(PROFILE[id])) this[feld] = an ? wert : STANDARD[feld];
		return an;
	}

	/** Darf sich gerade etwas bewegen? Cockpit UND Systemeinstellung müssen es erlauben. */
	get bewegungErlaubt() {
		if (!this.bewegung) return false;
		if (typeof window === 'undefined') return false;
		return !matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	/** Schriftgröße eine Stufe größer (+1) oder kleiner (-1) */
	schriftStufe(richtung) {
		const i = SCHRIFTGROESSEN.indexOf(this.schrift) + richtung;
		this.schrift = SCHRIFTGROESSEN[Math.max(0, Math.min(SCHRIFTGROESSEN.length - 1, i))];
	}
}

export const einstellungen = new Einstellungen();
