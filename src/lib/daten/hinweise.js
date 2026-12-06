// Erklärungen für das Werkzeug "Hinweise".
// In der Vorher-Version hängen sie an data-hinweis="id", in der Nachher-Version an data-loesung="id".

export const hinweise = {
	menue: {
		titel: 'Menü nur mit Maus',
		regel: 'WCAG 2.1.1 Tastatur',
		problem:
			'Die Menüpunkte sind <span> mit onclick. Mit Tab kommt man nicht hin, der Screenreader hört nur Text.',
		loesung: 'Echte Links <a href="#programm"> in einem <nav aria-label="Hauptmenü">.'
	},
	logo: {
		titel: 'Logo ohne Alternativtext',
		regel: 'WCAG 1.1.1 Nicht-Text-Inhalt',
		problem: 'Das Logo ist ein Bild mit Text darin, aber ohne alt. Man hört "logo-lumi.svg".',
		loesung: 'Der Name "Kino Lumi" ist echter Text. Das Symbol daneben hat aria-hidden.'
	},
	tafel: {
		titel: 'Leuchttafel Buchstabe für Buchstabe',
		regel: 'WCAG 1.3.1 Info und Beziehungen',
		problem: 'Jeder Buchstabe ist ein eigenes <span>. VoiceOver liest dann "N", "A", "C", "H" ...',
		loesung:
			'Die Tafel hat aria-hidden="true". Daneben steht der Satz einmal normal mit class="sr-only".'
	},
	ticker: {
		titel: 'Laufschrift ohne Stopp',
		regel: 'WCAG 2.2.2 Pausieren, Stoppen, Ausblenden',
		problem: 'Der Text läuft endlos. Man kann ihn nicht anhalten und kaum lesen.',
		loesung: 'Keine Laufschrift. Das Angebot steht als normaler Text da.'
	},
	angebot: {
		titel: 'Text als Bild',
		regel: 'WCAG 1.4.5 Bilder von Text',
		problem:
			'Das Angebot ist ein Bild. Ohne alt ist es für Screenreader weg, beim Zoomen wird es unscharf.',
		loesung: 'Echter HTML-Text. Er lässt sich vergrößern, übersetzen und vorlesen.'
	},
	kontrast: {
		titel: 'Grau auf Dunkel',
		regel: 'WCAG 1.4.3 Kontrast (Minimum)',
		problem:
			'Die Infos zum Film sind halb durchsichtiges Weiß auf Dunkel: nur etwa 2.5:1 Kontrast. Nötig sind 4.5:1.',
		loesung: 'Helleres Grau #a9b1c6 mit 9:1 Kontrast auf dem dunklen Hintergrund.'
	},
	karte: {
		titel: 'Ganze Karte klickbar, aber kein Link',
		regel: 'WCAG 2.1.1 und 4.1.2',
		problem:
			'Die Filmkarte ist ein <div> mit onclick. Für Tastatur und Screenreader ist sie nicht da.',
		loesung: 'Jede Vorstellung ist eine echte <button> mit aria-pressed.'
	},
	mehr: {
		titel: '"mehr..." sagt nichts',
		regel: 'WCAG 2.4.4 Linkzweck',
		problem:
			'Vier Links heißen "mehr...". In der Linkliste vom Screenreader weiß niemand, welcher Film gemeint ist.',
		loesung: 'Unsichtbarer Zusatztext: "Nachtzug nach Durrës um 20:15 Uhr".'
	},
	sitze: {
		titel: 'Nur Farbe zeigt frei und belegt',
		regel: 'WCAG 1.4.1 und 2.5.8',
		problem:
			'Rot und Grün sehen bei Rot-Grün-Schwäche gleich aus. Die Sitze sind 16 px klein und nur mit Maus wählbar.',
		loesung:
			'Form und Muster statt nur Farbe, 32 px groß, Pfeiltasten wie in einer Tabelle (role="grid").'
	},
	countdown: {
		titel: 'Falscher Countdown',
		regel: 'Dark Pattern: künstliche Dringlichkeit',
		problem:
			'Der Timer macht Stress. Bei 0:00 startet er einfach neu, die Plätze sind gar nicht reserviert.',
		loesung: 'Kein Timer. Die Plätze sind einfach gewählt, solange die Seite offen ist.'
	},
	platzhalter: {
		titel: 'Nur Platzhalter, kein Label',
		regel: 'WCAG 3.3.2 Beschriftungen',
		problem: 'Beim Tippen verschwindet "Name". Danach weiß man nicht mehr, welches Feld das war.',
		loesung: 'Sichtbares <label for="..."> über jedem Feld, dazu autocomplete="email".'
	},
	vorauswahl: {
		titel: 'Schon angehakt',
		regel: 'Dark Pattern: manipulative Vorauswahl',
		problem:
			'Snack, Ticket-Schutz und Newsletter sind schon gewählt. Wer nicht aufpasst, zahlt 9,39 € mehr.',
		loesung: 'Alle Extras sind am Anfang leer. Man wählt sie nur, wenn man sie will.'
	},
	fehler: {
		titel: 'Fehler nur als roter Rand',
		regel: 'WCAG 3.3.1 und 1.4.1',
		problem:
			'Bei einem Fehler wird nur der Rand rot. Kein Text, keine Hilfe, der Screenreader sagt nichts.',
		loesung:
			'Fehlerliste oben mit Links zu den Feldern, Text unter jedem Feld, aria-invalid und aria-describedby.'
	},
	weiter: {
		titel: '"Weiter" ist ein div',
		regel: 'WCAG 2.1.1 Tastatur',
		problem:
			'Mit der Tastatur kann man hier nicht buchen. Die ganze Kasse ist für diese Menschen kaputt.',
		loesung: 'Ein echter <button type="submit">. Enter im Formular funktioniert dann auch.'
	},
	kosten: {
		titel: 'Versteckte Kosten',
		regel: 'Dark Pattern: versteckte Kosten',
		problem: 'Die Servicegebühr von 3,50 € kommt erst im letzten Schritt, klein und grau.',
		loesung: 'Alle Kosten stehen von Anfang an in der Übersicht.'
	},
	cookie: {
		titel: 'Ungleiche Cookie-Tasten',
		regel: 'Dark Pattern: Interface-Einmischung',
		problem:
			'"Alle akzeptieren" ist groß und rot, "Ablehnen" fehlt ganz. Das × ist 12 px klein und nur mit Maus.',
		loesung:
			'Zwei gleich große Tasten: erlauben oder ablehnen. Der Banner steht oben im Text und überdeckt nichts.'
	},
	scham: {
		titel: 'Beschämen beim Ablehnen',
		regel: 'Dark Pattern: Confirmshaming',
		problem:
			'"Nein danke, ich zahle lieber den vollen Preis." Wer ablehnt, soll sich schlecht fühlen.',
		loesung: 'Neutrale Frage: "Newsletter abonnieren (freiwillig)".'
	},
	storno: {
		titel: 'Stornieren nur per Brief',
		regel: 'Dark Pattern: erschwerte Kündigung',
		problem: 'Buchen geht mit einem Klick, stornieren nur mit einem Brief an ein Postfach.',
		loesung: 'Taste "Buchung stornieren" direkt in der Bestätigung. So leicht wie das Buchen.'
	}
};
