// Alle Texte der Startseite auf Deutsch. en.js und fr.js haben genau dieselbe Struktur.
// Platzhalter in {geschweiften Klammern} füllt t() aus (zum Beispiel {n} oder {name}).
// Das Skript tools/i18n-pruefen.mjs prüft, dass jede Sprache jeden Schlüssel hat.

export default {
	meta: {
		titel: 'Punkto | Studio für barrierefreies Web',
		beschreibung:
			'Punkto ist ein Studio für barrierefreies Web. Erlebe, wie Menschen mit Einschränkungen das Web sehen, prüfe Kontraste und sieh zu, wie eine Seite von 19 auf 100 Punkte kommt.',
		locale: 'de-DE',
		prozent: ' %',
		zuEins: 'zu 1',
		// Monate selbst, weil nicht jeder Browser alle Sprachen kennt (Chrome hat kein Albanisch)
		monate: [
			'Januar',
			'Februar',
			'März',
			'April',
			'Mai',
			'Juni',
			'Juli',
			'August',
			'September',
			'Oktober',
			'November',
			'Dezember'
		],
		datum: '{t}. {m} {j}'
	},
	sprunglinks: {
		label: 'Sprunglinks',
		inhalt: 'Direkt zum Hauptinhalt springen',
		navigation: 'Zur Navigation springen',
		kontakt: 'Zum Kontakt springen'
	},
	kopf: {
		startseite: 'Punkto, zur Startseite',
		menue: 'Menü',
		hauptmenue: 'Hauptmenü',
		sprache: 'Sprache',
		links: [
			['#reparatur', 'Reparatur'],
			['#erleben', 'Erleben'],
			['#kontrast', 'Kontrast'],
			['#check', 'Check'],
			['#studio', 'Studio'],
			['#labor', 'Labor'],
			['#kontakt', 'Kontakt']
		]
	},
	held: {
		kicker: 'Punkto, das Studio für ein Web ohne Barrieren',
		zeilen: [['Das', 'Web'], ['gehört'], ['allen.']],
		braille: 'das web gehört allen.',
		brailleHinweis: 'Oben: derselbe Satz in Brailleschrift.',
		textVor:
			'Barrierefrei heißt: Jeder Mensch kann eine Website benutzen. Mit Maus oder Tastatur, mit Brille oder mit',
		textNach: '.',
		screenreader: 'Screenreader',
		screenreaderInfo:
			'Ein Programm, das blinden Menschen die Seite vorliest. Es sagt bei jedem Element den Namen, die Rolle und den Zustand.',
		cta1: 'Reparatur ansehen',
		cta2: 'Projekt anfragen',
		nochmal: 'Tab-Tour nochmal zeigen',
		hinweis: 'Jetzt du: Drück die Tab-Taste.'
	},
	reparatur: {
		titel: 'Eine Seite wird gesund.',
		vorspann:
			'Diese Ticket-Seite hat 6 typische Fehler und nur {n} von 100 Punkten. Scroll weiter oder nutze die Tasten unter dem Fenster. Bei jedem Schritt reparieren wir einen Fehler.',
		punkte: '{n} von 100 Punkten.',
		urteile: [
			'Die Seite ist kaputt.',
			'Die Seite ist besser.',
			'Die Seite ist fast gut.',
			'Die Seite ist barrierefrei.'
		],
		start: 'Start: kaputt',
		schritt: 'Schritt {n} von 6',
		zurueck: 'Zurück',
		weiter: 'Weiter',
		ansageStart: 'Kaputte Seite, {n} von 100 Punkten.',
		ansageSchritt: 'Schritt {n}: {titel}. {punkte} von 100 Punkten.',
		vorher: 'Vorher',
		nachher: 'Nachher',
		danach: 'Danach: {n} von 100 Punkten.',
		schrittSr: 'Schritt {n}:',
		repariert: 'WCAG {wcag}: {titel} repariert',
		mock: {
			adresse: 'kino-lumi.al/tickets',
			film: 'Nachtzug nach Durrës',
			zeit: 'Heute, 20:15 Uhr, Saal 1',
			name: 'Dein Name',
			namePlatz: 'Name',
			nameWert: 'Suisa',
			email: 'E-Mail',
			emailWert: 'suisa.mail.al',
			fehler: 'Es fehlt ein @. Zum Beispiel: name@mail.al',
			knopf: 'Jetzt buchen',
			altSchlecht: '"IMG_2041.jpg"',
			altGut: '"Ein Zug fährt nachts durch eine Ebene."'
		},
		schritte: [
			{
				titel: 'Kontrast',
				wcag: '1.4.3',
				punkte: 34,
				vorher: 'Hellgrauer Text auf Weiß. Der Kontrast ist nur 1,9 zu 1.',
				nachher: 'Der Text ist jetzt dunkel: 19 zu 1. Pflicht sind mindestens 4,5 zu 1.'
			},
			{
				titel: 'Größe und Zoom',
				wcag: '1.4.4, 1.4.10',
				punkte: 48,
				vorher: 'Die Schrift ist 11 Pixel klein und fest eingestellt.',
				nachher: 'Die Schrift ist in rem. Sie wächst mit dem Zoom und bricht sauber um.'
			},
			{
				titel: 'Alt-Text',
				wcag: '1.1.1',
				punkte: 62,
				vorher: 'Beim Plakat sagt der Screenreader nur "IMG_2041.jpg".',
				nachher: 'Jetzt sagt er, was zu sehen ist: ein Zug, der nachts durch eine Ebene fährt.'
			},
			{
				titel: 'Beschriftungen',
				wcag: '1.3.1, 3.3.2',
				punkte: 75,
				vorher: 'Im Feld steht nur ein grauer Platzhalter. Beim Tippen ist er weg.',
				nachher: 'Ein echtes Label steht über jedem Feld und bleibt stehen.'
			},
			{
				titel: 'Tastatur und Fokus',
				wcag: '2.1.1, 2.4.7',
				punkte: 88,
				vorher: 'Die Taste ist ein div. Mit der Tab-Taste kommt man nicht hin.',
				nachher: 'Ein echter button. Der gelbe Ring zeigt, wo man gerade ist.'
			},
			{
				titel: 'Fehlermeldung',
				wcag: '1.4.1, 3.3.1',
				punkte: 100,
				vorher: 'Nur ein roter Rand zeigt den Fehler. Wer Rot schlecht sieht, merkt nichts.',
				nachher: 'Ein Symbol und ein Satz sagen, was falsch ist und wie es richtig geht.'
			}
		]
	},
	warum: {
		titel: 'Warum das wichtig ist.',
		vorspann:
			'Barrierefreiheit ist kein Extra für wenige. Sie betrifft viele Menschen, fast jede Website und seit 2025 auch das Gesetz.',
		wer: {
			titel: 'Für wen?',
			text: 'der Menschen leben mit einer Behinderung. Das sind etwa 1,3 Milliarden, also 1 von 6.',
			quelle: 'Quelle: WHO, 2023',
			faelle: [
				['Dauerhaft:', 'blind, gehörlos, ein Arm'],
				['Vorübergehend:', 'Gips am Arm, nach einer OP'],
				['Situativ:', 'Baby im Arm, Sonne aufs Handy']
			]
		},
		web: {
			titel: 'Das Web heute',
			text: 'der 1 Million größten Startseiten haben erkennbare Fehler.',
			quelle: 'Quelle: WebAIM Million, 2026'
		},
		gesetz: {
			titel: 'Das Gesetz',
			text: 'Seit diesem Tag müssen Webshops, E-Tickets und Online-Banking in der EU barrierefrei sein (European Accessibility Act). In Deutschland heißt das Gesetz BFSG, in Österreich BaFG.'
		},
		fehler: {
			titel: 'Die 6 häufigsten Fehler',
			namen: [
				'Zu wenig Kontrast',
				'Bilder ohne Alt-Text',
				'Felder ohne Label',
				'Leere Links',
				'Leere Tasten',
				'Keine Sprache angegeben'
			],
			beschriftung:
				'Anteil der Startseiten mit diesem Fehler. 96 % aller gefundenen Fehler gehören zu diesen 6 Arten.',
			tabelle: 'Als Tabelle anzeigen',
			tabellenTitel: 'Die 6 häufigsten Fehler auf Startseiten, WebAIM 2026',
			spalteFehler: 'Fehler',
			spalteSeiten: 'Startseiten',
			hoeren: 'Diagramm anhören',
			hoerenStopp: 'Anhören stoppen',
			erkunden: 'Balken einzeln hören',
			wert: '{i} von {m}: {name}, {wert}',
			hoerenInfo:
				'Ein hoher Ton heißt: viele Startseiten. So hört man die Form des Diagramms, auch ohne es zu sehen. Das nennt man Sonifikation.'
		},
		zitat: {
			titel: 'Die Idee vom Web',
			uebersetzung:
				'Auf Deutsch: Die Stärke des Webs ist, dass es für alle da ist. Zugang für alle, egal mit welcher Behinderung, gehört fest dazu.',
			quelle: 'Tim Berners-Lee, Erfinder des World Wide Web'
		}
	},
	erleben: {
		titel: 'Erlebe es selbst.',
		vorspann:
			'Wähl eine Einschränkung und benutz die kleine Ticket-Seite. Dann schalte den Accessibility Shield ein und sieh, was sich ändert.',
		legende: 'Einschränkung wählen',
		loesung: 'Suisa Shehi Accessibility Shield',
		schildKurz: 'Shield an',
		loesungInfo: 'Die Einschränkung bleibt. Nur die Seite wird besser.',
		ansageArt: 'Simulation: {name}.',
		ansageLoesung: 'Accessibility Shield {an}.',
		an: 'eingeschaltet',
		aus: 'ausgeschaltet',
		wasIst: 'Was passiert?',
		wasHilft: 'Was hilft?',
		vereinfacht: 'Vereinfachte Simulation. Jeder Mensch erlebt das anders.',
		bewegungAus:
			'Bewegung ist aus. Darum zittert und springt hier nichts, es wird nur beschrieben.',
		buehne: 'Beispiel-Seite',
		tunnelHinweis: 'Beweg die Maus über die Seite oder geh mit Tab durch die Elemente.',
		arten: [
			{
				id: 'sehen',
				name: 'Sehschwäche',
				kurz: 'Alles verschwimmt',
				info: 'Viele Menschen sehen unscharf, auch mit Brille. Kleine, graue Schrift wird dann unlesbar.',
				hilft: 'Größere Schrift und starker Kontrast. Zoom bis 400 % ohne seitliches Scrollen.',
				wcag: 'WCAG 1.4.3, 1.4.4'
			},
			{
				id: 'protan',
				name: 'Rot-Schwäche (Protanopie)',
				kurz: 'Rot wirkt dunkel und wie Grün',
				info: 'Etwa einer von hundert Männern sieht Rot kaum. Rote Warnungen wirken dunkel und fast wie Grün oder Braun.',
				hilft: 'Farbe plus Wort plus Symbol. Warnungen nie nur in Rot.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'farbe',
				name: 'Grün-Schwäche (Deuteranopie)',
				kurz: 'Rot und Grün sehen gleich aus',
				info: 'Etwa jeder zwölfte Mann kann Rot und Grün schlecht unterscheiden. Ampelfarben allein sagen ihm nichts.',
				hilft: 'Farbe plus Wort plus Symbol. Der Status ist auch ohne Farbe klar.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'blaugelb',
				name: 'Blau-Gelb-Schwäche (Tritanopie)',
				kurz: 'Blau und Grün sehen gleich aus',
				info: 'Diese Farbschwäche ist selten. Blau und Grün sind schwer zu unterscheiden, Orange und Rot sehen sich ähnlich.',
				hilft: 'Farbe plus Wort plus Symbol. Nie nur die Farbe.',
				wcag: 'WCAG 1.4.1, 1.4.11'
			},
			{
				id: 'tunnel',
				name: 'Tunnelblick (Glaukom)',
				kurz: 'Nur die Mitte ist sichtbar',
				info: 'Bei Glaukom sieht man nur einen kleinen Kreis. Was am Rand steht, wird übersehen.',
				hilft:
					'Alles Wichtige steht zusammen, in klarer Reihenfolge. Nichts Wichtiges klebt am Rand.',
				wcag: 'WCAG 1.3.2, 2.4.3'
			},
			{
				id: 'makula',
				name: 'Makuladegeneration',
				kurz: 'Die Mitte fehlt',
				info: 'Im Alter wird diese Krankheit häufiger. Genau dort, wo man hinschaut, ist ein dunkler, unscharfer Fleck. Lesen wird sehr schwer.',
				hilft:
					'Großer Text, starker Kontrast, Zoom ohne seitliches Scrollen. Vorlesen und eine klare Reihenfolge helfen sehr.',
				wcag: 'WCAG 1.4.4, 1.4.10'
			},
			{
				id: 'legasthenie',
				name: 'Legasthenie',
				kurz: 'Buchstaben springen',
				info: 'Menschen mit Legasthenie lesen langsamer. Enge Zeilen und lange Wörter machen es schwerer.',
				hilft: 'Kurze Sätze, mehr Abstand, linksbündig, gut unterscheidbare Buchstaben.',
				wcag: 'WCAG 1.4.8, 1.4.12'
			},
			{
				id: 'zittern',
				name: 'Zittern',
				kurz: 'Die Hand ist unruhig',
				info: 'Bei Parkinson oder nach einem Schlaganfall trifft man kleine Ziele schwer.',
				hilft: 'Große Ziele mit Abstand, mindestens 24 Pixel. Und alles geht mit der Tastatur.',
				wcag: 'WCAG 2.5.8, 2.1.1'
			}
		],
		demo: {
			titel: 'Nachtzug nach Durrës',
			text: 'Ein Zug fährt durch die Nacht. Zwei Fremde reden bis zum Morgen über ihr Leben.',
			heute: 'Heute',
			zeiten: [
				['17:30', 'frei'],
				['20:15', 'voll'],
				['22:00', 'aus']
			],
			status: { frei: 'frei', voll: 'fast voll', aus: 'ausverkauft' },
			legende: 'Grün heißt frei, Orange fast voll, Rot ausverkauft.',
			email: 'E-Mail',
			buchen: 'Buchen',
			abbrechen: 'Abbrechen',
			aufgabe: 'Aufgabe: Klick 3-mal auf "Buchen".',
			treffer: 'Treffer',
			daneben: 'Daneben',
			geschafft: 'Geschafft! 3 Treffer.',
			tastatur: 'Mit der Tastatur triffst du immer: Tab, dann Enter.',
			nochmal: 'Nochmal',
			textSchwer:
				'In dieser außergewöhnlich atmosphärischen Literaturverfilmung begegnen sich zwei einander vollkommen unbekannte Reisende während einer nächtlichen Eisenbahnfahrt und offenbaren einander bis zum Morgengrauen ihre Lebensgeschichten.',
			gebucht: 'Gebucht! Das ist ein Beispiel, kein echtes Ticket.',
			abgebrochen: 'Nichts gebucht.'
		}
	},
	kontrast: {
		titel: 'Kontrast-Checker.',
		vorspann:
			'Prüf deine eigenen Farben. Der Checker rechnet wie die WCAG und sagt sofort, ob dein Text gut lesbar ist.',
		textfarbe: 'Textfarbe',
		hintergrund: 'Hintergrund',
		hexHinweis: 'Hex-Code, zum Beispiel #F2C14E',
		waehler: 'Farbe wählen',
		tauschen: 'Farben tauschen',
		beispiele: 'Beispiele',
		presets: [
			['Grau auf Weiß', '#9A9AA8', '#FFFFFF'],
			['Gelb auf Blau', '#FFE500', '#2323E6'],
			['Weiß auf Orange', '#FFFFFF', '#F28C28'],
			['Tusche auf Papier', '#0C0A09', '#FAFAF9']
		],
		ergebnis: 'Ergebnis',
		stufen: [
			['aa', 'AA, normaler Text', 4.5],
			['aaGross', 'AA, großer Text', 3],
			['aaa', 'AAA, normaler Text', 7],
			['aaaGross', 'AAA, großer Text', 4.5],
			['ui', 'Bedienelemente und Grafiken', 3]
		],
		bestanden: 'bestanden',
		nicht: 'nicht bestanden',
		vorschau: 'Vorschau',
		normal: 'So sieht normaler Text aus. Er muss leicht zu lesen sein.',
		gross: 'Großer Text, 24 Pixel',
		taste: 'Taste',
		vorschlagTitel: 'Vorschlag',
		vorschlag: 'Diese Textfarbe besteht {stufe}: {farbe}, {wert} zu 1.',
		uebernehmen: 'Übernehmen',
		allesGut: 'Alles bestanden. Diese Farben kannst du überall benutzen.',
		ungueltig: 'Bitte einen Hex-Code mit 6 Zeichen eingeben, zum Beispiel #1A2B3C.',
		ansage: 'Kontrast {wert} zu 1. {aa}, {aaa}.',
		aaBestanden: 'AA bestanden',
		aaNicht: 'AA nicht bestanden',
		aaaBestanden: 'AAA bestanden',
		aaaNicht: 'AAA nicht bestanden',
		uebernommen: 'Vorschlag übernommen.'
	},
	prinzipien: {
		titel: 'Vier Prinzipien.',
		vorspann:
			'Die WCAG sind die Regeln für Barrierefreiheit im Web. Sie stehen auf vier Säulen. Tipp: Diese Tabs gehen auch mit den Pfeiltasten.',
		tablist: 'Prinzipien der WCAG',
		tabs: [
			['wahrnehmbar', 'W', 'Wahrnehmbar'],
			['bedienbar', 'B', 'Bedienbar'],
			['verstaendlich', 'V', 'Verständlich'],
			['robust', 'R', 'Robust']
		],
		wahrnehmbar: {
			titel: 'Alle können den Inhalt sehen oder hören',
			text: 'Bilder brauchen einen Alt-Text, Videos Untertitel. Text braucht genug Kontrast: mindestens 4,5 zu 1, für Stufe AAA sogar 7 zu 1.',
			link: 'Zum Kontrast-Checker'
		},
		bedienbar: {
			titel: 'Alles geht auch ohne Maus',
			text: 'Viele Menschen benutzen nur die Tastatur. Diese Tasten muss jede Website verstehen:',
			tasten: [
				[['Tab'], 'zum nächsten Element'],
				[['Shift', 'Tab'], 'zurück'],
				[['Enter'], 'Link öffnen, Taste drücken'],
				[['Leertaste'], 'Taste drücken, Haken setzen'],
				[['←', '→'], 'in Tabs, Listen und Reglern wandern'],
				[['Esc'], 'Fenster und Menüs schließen']
			]
		},
		verstaendlich: {
			titel: 'Klare Sprache, klare Fehler',
			text: 'Kurze Sätze helfen allen. So klingt derselbe Hinweis schwer und leicht:',
			schwer: 'Schwer',
			leicht: 'Leicht',
			schwerText:
				'Die Inanspruchnahme der Stornierungsoption ist unter Berücksichtigung der Fristen gemäß Ziffer 4.2 der AGB möglich.',
			leichtText:
				'Du kannst dein Ticket bis 1 Stunde vor dem Film stornieren. Du bekommst das Geld zurück.'
		},
		robust: {
			titel: 'Sauberer Code für alle Programme',
			text: 'Screenreader lesen den Code, nicht das Design. Ein echter Button bringt alles von selbst mit.',
			falsch: 'Falsch',
			richtig: 'Richtig',
			wort: 'Weiter',
			falschText: 'Nur mit Maus. Der Screenreader sagt nur "Weiter".',
			richtigText: 'Tab, Enter und Leertaste gehen. Man hört "Weiter, Taste".'
		}
	},
	check: {
		titel: 'Wie barrierefrei ist deine Seite?',
		vorspann:
			'Hak ab, was deine Website schon kann. Der Score rechnet sofort mit. Darunter prüfst du diese Seite oder deinen eigenen Code automatisch.',
		listeTitel: 'Checkliste',
		wieTesten: 'So testest du es',
		punkte: [
			[
				'wahrnehmbar',
				'Jedes Bild hat einen passenden Alt-Text oder alt="".',
				'Geh mit dem Screenreader über jedes Bild. Hörst du, was wichtig ist?',
				'1.1.1'
			],
			[
				'wahrnehmbar',
				'Videos haben Untertitel, Audio hat ein Transkript.',
				'Schalte den Ton aus. Verstehst du trotzdem alles?',
				'1.2.2'
			],
			[
				'wahrnehmbar',
				'Text hat mindestens 4,5 zu 1 Kontrast.',
				'Prüf deine Farben mit dem Kontrast-Checker auf dieser Seite.',
				'1.4.3'
			],
			[
				'wahrnehmbar',
				'Infos stehen nicht nur in Farbe da.',
				'Stell im Cockpit "Keine Farben" ein. Ist alles noch klar?',
				'1.4.1'
			],
			[
				'bedienbar',
				'Alles geht mit der Tastatur.',
				'Leg die Maus weg. Kommst du mit Tab, Enter und Escape überall hin?',
				'2.1.1'
			],
			[
				'bedienbar',
				'Der Fokus ist immer gut sichtbar.',
				'Drück mehrmals Tab. Siehst du immer, wo du gerade bist?',
				'2.4.7'
			],
			[
				'bedienbar',
				'Es gibt einen Sprunglink zum Inhalt.',
				'Lade die Seite und drück einmal Tab. Kommt zuerst "Zum Inhalt springen"?',
				'2.4.1'
			],
			[
				'bedienbar',
				'Nichts blinkt, Bewegung lässt sich stoppen.',
				'Stell im System "Bewegung reduzieren" ein. Steht dann alles still?',
				'2.2.2, 2.3.1'
			],
			[
				'verstaendlich',
				'Die Sprache der Seite ist angegeben.',
				'Schau in den Code: Hat das <html>-Element ein lang-Attribut?',
				'3.1.1'
			],
			[
				'verstaendlich',
				'Jedes Formularfeld hat ein sichtbares Label.',
				'Füll das Formular aus. Weißt du bei jedem Feld, was hinein soll?',
				'3.3.2'
			],
			[
				'verstaendlich',
				'Fehler werden als Text erklärt.',
				'Schick das Formular leer ab. Steht da, was falsch ist und wie es richtig geht?',
				'3.3.1'
			],
			[
				'robust',
				'Tasten und Links haben einen klaren Namen.',
				'Hör dir im Screenreader die Liste aller Links an. Versteht man jeden Link allein?',
				'2.4.4, 4.1.2'
			],
			[
				'robust',
				'Mit einem echten Screenreader getestet.',
				'Teste mit NVDA (Windows) oder VoiceOver (Mac und iPhone).',
				'4.1.2'
			]
		],
		score: 'Score',
		vonHundert: 'von 100',
		erfuellt: '{n} von {gesamt} erfüllt',
		stufen: ['Noch viele Barrieren', 'Auf gutem Weg', 'Fast geschafft', 'Vorbildlich'],
		ansage: 'Score {n} von 100. {stufe}.',
		leeren: 'Checkliste leeren',
		autoTitel: 'Automatischer Schnelltest',
		autoText:
			'Prüft 10 Regeln, die ein Programm erkennen kann. Alles andere kann nur ein Mensch prüfen.',
		dieseSeite: 'Diese Seite prüfen',
		eigenerCode: 'Eigenen HTML-Code prüfen',
		codeLabel: 'Dein HTML-Code',
		codeHinweis:
			'Füg den Code einer Seite ein. Er wird nur in deinem Browser geprüft und nicht verschickt.',
		beispiel: 'Beispiel mit Fehlern einfügen',
		beispielCode:
			'<html>\n<head><title></title></head>\n<body>\n  <div class="logo"><img src="logo.png"></div>\n  <h3>Willkommen</h3>\n  <input placeholder="E-Mail">\n  <button><svg viewBox="0 0 24 24"></svg></button>\n  <a href="/mehr"></a>\n</body>\n</html>',
		codePruefen: 'Code prüfen',
		codeLeer: 'Füg zuerst HTML-Code ein.',
		ergebnisSeite: 'Ergebnis für diese Seite',
		ergebnisCode: 'Ergebnis für deinen Code',
		bestanden: '{n} von {gesamt} Regeln bestanden',
		ansageAuto: 'Schnelltest fertig: {n} von {gesamt} Regeln bestanden.',
		stellen: '{n} Stellen',
		stelle: '1 Stelle',
		ok: 'bestanden',
		nichtOk: 'nicht bestanden',
		regeln: [
			['titel', 'Die Seite hat einen Titel'],
			['lang', 'Die Sprache ist angegeben'],
			['h1', 'Genau eine Hauptüberschrift (h1)'],
			['ebenen', 'Keine Sprünge bei Überschriften'],
			['alt', 'Bilder haben einen Alt-Text'],
			['tasten', 'Tasten haben einen Namen'],
			['links', 'Links haben einen Namen'],
			['labels', 'Formularfelder haben ein Label'],
			['sprung', 'Es gibt einen Sprunglink'],
			['bereiche', 'Bereiche header, nav, main und footer']
		],
		grenze:
			'Automatische Tests finden nur einen Teil der Probleme. Teste immer auch mit Tastatur und Screenreader.'
	},
	erklaerung: {
		titel: 'Erklärung zur Barrierefreiheit',
		text: 'Aus deinem Check wird ein Entwurf. Was du noch nicht abgehakt hast, steht als bekannte Lücke drin. Viele Online-Shops und Dienste müssen so eine Erklärung nach dem BFSG zeigen.',
		hinweis: 'Ein Entwurf, kein Rechtsrat. Lass ihn prüfen, bevor du ihn veröffentlichst.',
		name: 'Name der Website',
		url: 'Adresse',
		urlHinweis: 'Zum Beispiel https://shop.beispiel.al',
		email: 'E-Mail für Rückmeldungen',
		stand: 'Wie gut erfüllt die Seite WCAG 2.2 AA?',
		standInfo: 'Vorschlag aus deinem Score: {n} von 100.',
		stati: ['Vollständig', 'Teilweise', 'Noch nicht'],
		methode: 'Wie wurde geprüft?',
		methoden: ['Selbstprüfung', 'Prüfung durch Fachleute'],
		vorschau: 'Vorschau',
		kopieren: 'Text kopieren',
		kopiert: 'Die Erklärung ist kopiert.',
		speichern: 'Als Textdatei speichern',
		datei: 'erklaerung-barrierefreiheit.txt',
		gespeichert: 'Die Datei ist gespeichert.',
		vorlage: {
			titel: 'Erklärung zur Barrierefreiheit',
			einleitung:
				'{name} soll für alle Menschen nutzbar sein: mit Maus, Tastatur, Screenreader oder Vergrößerung. Grundlage sind die WCAG 2.2 (Stufe AA), die Norm EN 301 549 und das Barrierefreiheitsstärkungsgesetz (BFSG).',
			standTitel: 'Stand der Vereinbarkeit',
			stand: [
				'Diese Website erfüllt die WCAG 2.2 AA vollständig.',
				'Diese Website erfüllt die WCAG 2.2 AA teilweise.',
				'Diese Website erfüllt die WCAG 2.2 AA noch nicht.'
			],
			lueckenTitel: 'Bekannte Lücken',
			keineLuecken: 'Uns sind zurzeit keine Lücken bekannt.',
			lueckenText: 'Diese Punkte sind noch nicht gelöst. Wir arbeiten daran:',
			pruefungTitel: 'Wie wir geprüft haben',
			pruefung: '{methode} am {datum}.',
			kontaktTitel: 'Feedback und Kontakt',
			kontakt:
				'Etwas funktioniert für dich nicht? Schreib uns an {email}. Wir antworten so schnell wie möglich und helfen dir auf einem anderen Weg weiter.',
			kontaktOhne:
				'Etwas funktioniert für dich nicht? Schreib uns über unser Kontaktformular. Wir antworten so schnell wie möglich und helfen dir auf einem anderen Weg weiter.',
			durchsetzungTitel: 'Wenn keine Lösung kommt',
			durchsetzung:
				'Bekommst du keine zufriedenstellende Antwort, kannst du dich an die zuständige Marktüberwachungsbehörde wenden.',
			standardName: 'Diese Website'
		}
	},
	studio: {
		titel: 'Das Studio.',
		vorspann:
			'Punkto baut Websites, die alle Menschen benutzen können. Mit Maus, Tastatur, Stimme oder Screenreader.',
		name: {
			titel: 'Warum Punkto?',
			text: 'Punkto kommt von Punkt. In der Brailleschrift sind sechs Punkte ein Buchstabe. Beim Fokus zeigt ein Punkt, wo du gerade bist. Aus kleinen Punkten wird ein Web für alle.'
		},
		mission: {
			titel: 'Unsere Mission',
			text: 'Barrierefreiheit von der ersten Skizze an. Ohne Overlay, ohne Ausreden. Schön und benutzbar gehören zusammen.'
		},
		arbeit: {
			titel: 'So arbeiten wir',
			schritte: [
				['Prüfen', 'Mit Tastatur, Screenreader und Menschen mit Behinderung.'],
				['Gestalten', 'Kontrast, klare Sprache und große Ziele von Anfang an.'],
				['Bauen', 'Semantisches HTML zuerst, ARIA nur wenn nötig.'],
				['Begleiten', 'Schulungen und eine ehrliche Erklärung zur Barrierefreiheit.']
			]
		},
		werte: {
			titel: 'Was uns wichtig ist',
			liste: [
				['Nichts über uns ohne uns.', 'Wir testen mit den Menschen, für die wir bauen.'],
				['Ehrlich statt perfekt.', 'Wir sagen, was noch fehlt.'],
				['Schön und barrierefrei.', 'Das ist kein Widerspruch.']
			]
		},
		team: {
			titel: 'Wer dahinter steht',
			text: 'Idee, Marke, Design, Code und Texte: {autor}.'
		},
		anfragen: 'Projekt anfragen'
	},
	labor: {
		titel: 'Ein Kino, zwei Versionen.',
		vorspann:
			'Unser Live-Labor ist ein erfundenes Kino, unser Beispiel-Kunde. Die Vorher-Version hat typische Fehler, die Nachher-Version ist barrierefrei. Unten auf jeder Seite ist eine gelbe Leiste mit Prüfbericht, Screenreader und Bildschirmvorhang.',
		sprachHinweis: '',
		punkte: 'von 100 Punkten',
		oeffnen: '{titel}-Version öffnen',
		versionen: [
			{
				pfad: '/vorher',
				titel: 'Vorher',
				punkte: 19,
				text: 'So sind viele Seiten gebaut: schön, aber nur mit Maus. Dazu 6 Dark Patterns an der Kasse.',
				warnung:
					'Achtung: Diese Seite hat mit Absicht eine Laufschrift und ein Feld, das 1-mal pro Sekunde blinkt. Mit "Animationen aus" im Cockpit steht alles still.',
				bild: '/vergleich/tastatur-vorher.webp',
				alt: 'Vorschau der Vorher-Version mit rot markierten Elementen, die nur mit der Maus gehen.'
			},
			{
				pfad: '/nachher',
				titel: 'Nachher',
				punkte: 100,
				text: 'Gleiches Design, aber barrierefrei nach WCAG 2.2 AA. Buchbar mit Tastatur und Screenreader.',
				warnung: '',
				bild: '/vergleich/tastatur-nachher.webp',
				alt: 'Vorschau der Nachher-Version mit dem Tab-Weg durch alle Filme.'
			}
		],
		vergleichTitel: 'Vergleich mit dem Schieberegler',
		vergleich: {
			legende: 'Was willst du vergleichen?',
			vorher: 'Vorher',
			nachher: 'Nachher',
			regler: 'Vorher und Nachher vergleichen',
			wert: '{n} Prozent Vorher sichtbar'
		},
		vergleiche: [
			{
				id: 'sehen',
				titel: 'Mit Grün-Schwäche',
				altVorher:
					'Vorher, mit Grün-Schwäche: Alle Sitze haben fast dieselbe Farbe. Man sieht nicht, welche frei sind.',
				altNachher:
					'Nachher, mit Grün-Schwäche: Belegte Sitze haben Streifen und ein X. Freie Sitze sind leer, Rollstuhlplätze haben ein Symbol.',
				text: 'Etwa jeder zwölfte Mann hat eine Rot-Grün-Schwäche. Vorher zeigt nur die Farbe, ob ein Platz frei ist. Nachher zeigen es Form und Muster.'
			},
			{
				id: 'tastatur',
				titel: 'Mit der Tastatur',
				altVorher:
					'Vorher: Rote Rahmen zeigen alles, was nur mit der Maus geht. Die Filme und Uhrzeiten erreicht man mit Tab nicht.',
				altNachher:
					'Nachher: Ein gelber Pfad mit Nummern führt mit der Tab-Taste durch alle Filme und Uhrzeiten.',
				text: 'Viele Menschen benutzen keine Maus. Vorher sind die Filme für sie unerreichbar, nachher führt die Tab-Taste durch alles.'
			},
			{
				id: 'screenreader',
				titel: 'Mit Screenreader',
				altVorher:
					'Vorher im Screenreader: Das Logo heißt logo-lumi.svg und die Leuchttafel wird Buchstabe für Buchstabe gelesen.',
				altNachher:
					'Nachher im Screenreader: Eine klare Liste mit Banner, Navigation, Links und Überschriften.',
				text: 'Ein Screenreader sieht kein Design. Vorher hört man Dateinamen und einzelne Buchstaben, nachher eine klare Struktur.'
			}
		]
	},
	hoeren: {
		titel: 'Hör mal rein.',
		vorspann:
			'So ungefähr klingt ein Screenreader auf der Nachher-Seite. Er sagt bei jedem Element: Name, Rolle und Zustand. Die Stimme kommt direkt aus deinem Browser.',
		abspielen: 'Abspielen',
		anhalten: 'Anhalten',
		leer: 'Hier erscheinen die Untertitel.',
		transkript: 'Transkript',
		zeilen: [
			'Kino Lumi: Programm und Tickets. Webseite.',
			'Zum Inhalt springen, Link.',
			'Hauptmenü, Navigation, Liste, 4 Einträge.',
			'Diese Woche im Kino Lumi, Überschrift Ebene 1.',
			'Nachtzug nach Durrës um 20:15 Uhr, Taste, ausgewählt.',
			'Reihe C, Platz 5, Taste, nicht ausgewählt.',
			'Platz C5 gewählt. 1 Platz, 8 Euro.'
		]
	},
	stimme: {
		eingebaut: 'Stimme: eSpeak NG, in die Seite eingebaut (wie im Screenreader NVDA)',
		name: 'Stimme: {name}',
		fehltTitel: 'Auf diesem Gerät fehlt eine Stimme für diese Sprache.',
		fehltText:
			'Darum klingt der Text vielleicht falsch. In Windows unter Einstellungen > Zeit und Sprache eine Sprache mit Sprachausgabe hinzufügen. Am Mac unter Systemeinstellungen > Bedienungshilfen > Gesprochene Inhalte eine Stimme wählen. Oder Microsoft Edge benutzen, dort sind viele Stimmen schon dabei.',
		keine: 'Dein Browser kann nicht vorlesen. Lies einfach das Transkript.'
	},
	fragen: {
		titel: 'Kritische Fragen.',
		vorspann: 'Diese Fragen kommen fast immer. Hier sind kurze, ehrliche Antworten.',
		oeffnen: 'Zum Selbst-Check',
		liste: [
			[
				'Reicht nicht ein Plugin, das alles automatisch macht?',
				'Nein. Solche "Overlays" reparieren den Code nicht. Die US-Behörde FTC hat 2025 die Firma accessiBe zu 1 Million Dollar Strafe verpflichtet, weil sie das versprochen hat.'
			],
			[
				'Lighthouse sagt 100 Punkte. Sind wir fertig?',
				'Nein. Automatische Tests finden nur einen Teil der Fehler. Ob ein Alt-Text Sinn macht, prüft nur ein Mensch. Teste immer mit Tastatur und Screenreader.'
			],
			[
				'Ist Barrierefreiheit nur für blinde Menschen?',
				'Nein. Sie hilft Menschen mit Sehschwäche, Gehörlosen, Menschen mit Zittern, mit ADHS, älteren Menschen und allen, die gerade nur eine Hand frei haben.'
			],
			[
				'Macht das nicht viel mehr Arbeit?',
				'Am Anfang kaum. Ein echter <button> ist sogar weniger Code als ein <div> mit selbstgebauter Tastatur-Logik. Teuer wird es nur, wenn man später alles umbaut.'
			],
			[
				'Macht Barrierefreiheit das Design langweilig?',
				'Nein. Diese Seite hat kräftige Farben, riesige Schrift und Animationen. Alles respektiert "reduzierte Bewegung" und ist mit Tastatur und Screenreader benutzbar.'
			]
		]
	},
	glossar: {
		titel: 'Glossar.',
		vorspann: 'Schwere Wörter, einfach erklärt.',
		begriffe: [
			['WCAG', 'Die Regeln für Barrierefreiheit im Web, vom W3C. Aktuell ist Version 2.2.'],
			[
				'Screenreader',
				'Ein Programm, das die Seite vorliest. Zum Beispiel NVDA, JAWS oder VoiceOver.'
			],
			['Alt-Text', 'Ein kurzer Text, der ein Bild beschreibt. Der Screenreader liest ihn vor.'],
			['Kontrast', 'Der Unterschied in der Helligkeit zwischen Text und Hintergrund.'],
			['Fokus', 'Das Element, das gerade die Tastatur bekommt. Man sieht es am Rahmen.'],
			['ARIA', 'Zusätzliche Attribute, die dem Screenreader mehr erklären. Erst HTML, dann ARIA.'],
			[
				'Landmark',
				'Ein Bereich der Seite wie header, nav, main oder footer. Man kann direkt hinspringen.'
			],
			[
				'EAA, BFSG, BaFG',
				'Das EU-Gesetz und seine Fassungen in Deutschland und Österreich. Sie gelten seit dem 28. Juni 2025.'
			]
		]
	},
	kontakt: {
		titel: 'Lass uns reden.',
		vorspann:
			'Du planst eine Website, einen Shop oder eine App? Erzähl uns davon. Wir zeigen dir, wie sie für alle funktioniert.',
		anfragen: 'Projekt anfragen',
		punkte: [
			['Kostenloser Kurz-Check', 'Wir prüfen eine Seite mit Tastatur und Screenreader.'],
			['Klare Sprache', 'Keine Fachwörter ohne Erklärung.'],
			['Ehrliche Antwort', 'Auch wenn die Antwort "noch nicht" heißt.']
		],
		demo: 'Hinweis: Das Formular ist eine Vorschau und verschickt noch nichts.'
	},
	anfrage: {
		titel: 'Projekt anfragen',
		intro: 'Felder mit "Pflicht" müssen ausgefüllt sein. Fehler zeigen wir dir sofort.',
		pflicht: 'Pflicht',
		optional: 'optional',
		schliessen: 'Anfrage schließen',
		name: 'Name',
		nameLeer: 'Gib deinen Namen ein.',
		email: 'E-Mail',
		emailHinweis: 'Zum Beispiel name@firma.de',
		emailLeer: 'Gib deine E-Mail-Adresse ein.',
		emailFalsch: 'Die E-Mail-Adresse braucht ein @ und einen Punkt, zum Beispiel name@firma.de.',
		firma: 'Firma oder Organisation',
		art: 'Worum geht es?',
		arten: ['Prüfung (Audit)', 'Website neu gestalten', 'Neue Website', 'Schulung'],
		artLeer: 'Wähl aus, worum es geht.',
		zeit: 'Wann soll es losgehen?',
		zeiten: ['So bald wie möglich', 'In 1 bis 3 Monaten', 'Später'],
		nachricht: 'Nachricht',
		nachrichtHinweis: 'Mindestens 20 Zeichen.',
		nachrichtLeer: 'Schreib uns kurz, worum es geht.',
		nachrichtKurz: 'Die Nachricht ist zu kurz. Noch {n} Zeichen.',
		zeichen: 'Noch {n} von {max} Zeichen',
		zeichenAnsage: 'Noch {n} Zeichen.',
		zustimmung: 'Ich bin einverstanden, dass Punkto meine Angaben für die Antwort benutzt.',
		zustimmungLeer: 'Bitte stimm zu, damit wir antworten dürfen.',
		senden: 'Anfrage senden',
		abbrechen: 'Abbrechen',
		fehlerTitel1: 'Bitte prüfe 1 Angabe:',
		fehlerTitel: 'Bitte prüfe {n} Angaben:',
		ansageFehler: 'Die Anfrage hat {n} Fehler. Die Liste steht oben im Formular.',
		danke: 'Danke, {name}!',
		dankeText:
			'Alle Angaben sind vollständig. Hinweis: Das Formular ist eine Vorschau, es wurde nichts verschickt.',
		fertig: 'Schließen'
	},
	fuss: {
		erklaerungTitel: 'Erklärung zur Barrierefreiheit',
		erklaerung:
			'Diese Seite soll WCAG 2.2 Stufe AA erfüllen, an vielen Stellen auch AAA. Getestet mit Tastatur, Zoom bis 400 %, Windows-Kontrastdesign, axe-core und unserem eigenen Prüfbericht. Ein Test mit echten Screenreader-Nutzern steht noch aus. Etwas funktioniert nicht?',
		erklaerungLink: 'Schreib uns',
		projektTitel: 'Projekt',
		vorher: 'Vorher-Version',
		nachher: 'Nachher-Version',
		quellenTitel: 'Quellen',
		marke: 'Studio für barrierefreies Web',
		credits:
			'Design und Code: {autor}, {datum}. Gebaut mit SvelteKit, Svelte 5 und Tailwind CSS. Schriften: Syne, Plus Jakarta Sans und JetBrains Mono. Lese-Schrift: Atkinson Hyperlegible vom Braille Institute.'
	},
	cockpit: {
		taste: 'Barrierefreiheit',
		titel: 'Seite anpassen',
		untertitel: 'Gilt sofort und wird auf diesem Gerät gespeichert.',
		schliessen: 'Cockpit schließen',
		ansicht: 'Ansicht',
		farbschema: 'Farbschema',
		schemata: ['System', 'Hell', 'Dunkel'],
		schrift: 'Schriftgröße',
		zeilen: 'Zeilenabstand',
		zeilenArten: ['Normal', 'Weit', 'Sehr weit'],
		kontrast: ['Hoher Kontrast', 'Schwarz, Weiß und Gelb. Mindestens 7 zu 1.'],
		abstand: ['Mehr Abstand', 'Buchstaben und Wörter weiter auseinander.'],
		leseschrift: [
			'Lese-Schrift',
			'Atkinson Hyperlegible vom Braille Institute: Jedes Zeichen sieht anders aus, auch I, l und 1.'
		],
		legasthenie: [
			'Legasthenie-Schrift',
			'OpenDyslexic: Die Buchstaben sind unten schwerer. Manchen hilft das beim Lesen.'
		],
		bewegungTitel: 'Bewegung und Fokus',
		animationen: ['Animationen', 'Aus: Nichts bewegt sich mehr, auch nicht beim Scrollen.'],
		fokusmodus: [
			'Fokus-Modus',
			'Weniger Ablenkung: Deko aus, nur der Abschnitt in der Mitte ist hell.'
		],
		hervorheben: ['Fokus und Links hervorheben', 'Sehr dicker Rahmen, alle Links unterstrichen.'],
		lesenTitel: 'Lesehilfen',
		vorlesen: 'Ab hier vorlesen',
		vorlesenInfo:
			'Liest ab der Stelle, die du gerade siehst. Tipp: Markier vorher Text, dann liest es nur diesen.',
		vorlesenKein: 'Dein Browser kann nicht vorlesen.',
		stimme: 'Stimme und Akzent',
		stimmeAuto: 'Automatisch (beste Stimme)',
		stimmeEspeak: 'eSpeak NG (in die Seite eingebaut)',
		tempo: 'Sprechtempo',
		probe: 'Probe hören',
		probeText: 'Hallo! So klinge ich beim Vorlesen.',
		ansageStimme: 'Stimme: {name}.',
		lineal: ['Leselineal', 'Ein heller Streifen folgt der Maus, der Rest wird dunkler.'],
		farbeTitel: 'Farbsehen ausprobieren',
		farbeInfo: 'Zeigt die ganze Seite so, wie Menschen mit Farbsehschwäche sie sehen.',
		farbsichten: ['Normal', 'Rot-Schwäche', 'Grün-Schwäche', 'Blau-Gelb-Schwäche', 'Keine Farben'],
		pruefenTitel: 'Prüfwerkzeuge',
		visualizer: [
			'Screenreader-Visualizer',
			'Zeigt beim Tabben, was ein Screenreader sagt, und zeichnet deinen Tab-Weg auf die Seite.'
		],
		alttexte: [
			'Alt-Texte zeigen',
			'Schreibt an jedes Bild seinen Alt-Text. Deko-Bilder und fehlende Texte sind markiert.'
		],
		befehle: 'Befehle öffnen',
		tastaturTitel: 'Tastatur',
		kuerzel: ['Tastenkürzel', 'Zum Beispiel B für dieses Cockpit, V zum Vorlesen.'],
		alleKuerzel: 'Alle Tastenkürzel ansehen',
		zuruecksetzen: 'Alles zurücksetzen',
		an: '{name} eingeschaltet.',
		aus: '{name} ausgeschaltet.',
		ansageSchema: 'Farbschema {name}.',
		ansageSchrift: 'Schriftgröße {n} Prozent.',
		ansageZeilen: 'Zeilenabstand {name}.',
		ansageFarbe: 'Farbsehen: {name}.',
		ansageReset: 'Alle Einstellungen zurückgesetzt.',
		ansageTempo: 'Sprechtempo {n}.',
		profileTitel: 'Schnellprofile',
		profileInfo:
			'Ein Klick schaltet mehrere Hilfen auf einmal an. Noch ein Klick schaltet sie wieder aus.',
		profile: [
			{
				id: 'sehen',
				name: 'Sehen',
				text: 'Schrift 130 %, Lese-Schrift, hoher Kontrast, starker Fokus'
			},
			{ id: 'lesen', name: 'Lesen', text: 'Legasthenie-Schrift, mehr Abstand, Leselineal' },
			{ id: 'ruhe', name: 'Ruhe', text: 'Fokus-Modus, keine Animationen' },
			{ id: 'tastatur', name: 'Tastatur', text: 'Starker Fokus, Tastenkürzel, Tab-Weg sichtbar' }
		],
		ansageProfilAn: 'Profil {name} an: {text}.',
		ansageProfilAus: 'Profil {name} aus.',
		screenreader: [
			'Screenreader-Simulator starten',
			'Bildschirm schwarz, nur Tastatur und Sprache. Taste R.'
		]
	},
	kuerzel: {
		strg: 'Strg',
		titel: 'Tastenkürzel',
		schliessen: 'Tastenkürzel schließen',
		benutzen: ['Tastenkürzel benutzen', 'Aus, wenn du mit Sprachsteuerung arbeitest.'],
		aufSeite: 'Auf dieser Seite',
		feld: 'Gilt nicht, während du in einem Feld schreibst.',
		liste: [
			['?', 'Diese Übersicht öffnen'],
			['B', 'Barrierefreiheit anpassen (Cockpit)'],
			['V', 'Ab hier vorlesen, noch einmal: Pause'],
			['L', 'Leselineal an oder aus'],
			['F', 'Fokus-Modus an oder aus'],
			['S', 'Screenreader-Visualizer an oder aus'],
			['T', 'Alt-Texte an oder aus'],
			['R', 'Screenreader-Simulator an oder aus'],
			['Strg K', 'Befehle öffnen (am Mac: Cmd K)'],
			['D', 'Hell oder Dunkel'],
			['K', 'Hoher Kontrast an oder aus'],
			['A', 'Animationen an oder aus'],
			['+', 'Schrift größer'],
			['-', 'Schrift kleiner']
		],
		ueberall: 'Überall im Web',
		allgemein: [
			['Tab', 'Zum nächsten Link oder Feld'],
			['Shift + Tab', 'Einen Schritt zurück'],
			['Enter', 'Link öffnen, Taste drücken'],
			['Leertaste', 'Schalter und Häkchen'],
			['Pfeiltasten', 'Tabs, Auswahl, Regler, Sitzplan'],
			['Esc', 'Menü, Dialog oder Vorlesen schließen']
		],
		ansage: 'Tastenkürzel {an}.',
		an: 'eingeschaltet',
		aus: 'ausgeschaltet'
	},
	visualizer: {
		region: 'Screenreader-Visualizer',
		sagt: 'Ein Screenreader sagt:',
		rolle: 'Rolle',
		name: 'Name',
		zustand: 'Zustand',
		ohneName: 'kein Name',
		keinZustand: 'keiner',
		schritt: 'Tab-Schritt {n}',
		start: 'Drück Tab. Hier steht, was ein Screenreader vorliest. Der gelbe Pfad zeigt deinen Weg.',
		leeren: 'Pfad löschen',
		aus: 'Ausschalten',
		ebene: 'Überschrift Ebene {n}',
		rollen: {
			link: 'Link',
			button: 'Taste',
			textbox: 'Textfeld',
			checkbox: 'Markierungsfeld',
			radio: 'Optionstaste',
			combobox: 'Auswahlfeld',
			slider: 'Schieberegler',
			switch: 'Schalter',
			img: 'Bild',
			navigation: 'Navigation',
			main: 'Hauptbereich',
			banner: 'Banner',
			contentinfo: 'Fußzeile',
			region: 'Bereich',
			form: 'Formular',
			search: 'Suche',
			list: 'Liste',
			listbox: 'Liste',
			option: 'Option',
			group: 'Gruppe',
			dialog: 'Dialog',
			tab: 'Tab',
			tablist: 'Tab-Liste',
			tabpanel: 'Tab-Inhalt',
			menuitem: 'Menüeintrag'
		},
		zustaende: {
			markiert: 'markiert',
			nichtMarkiert: 'nicht markiert',
			ausgewaehlt: 'ausgewählt',
			nichtAusgewaehlt: 'nicht ausgewählt',
			an: 'ein',
			aus: 'aus',
			erweitert: 'erweitert',
			reduziert: 'reduziert',
			aktuell: 'aktuell',
			abgeblendet: 'nicht verfügbar',
			erforderlich: 'erforderlich',
			ungueltig: 'ungültige Eingabe',
			gedrueckt: 'gedrückt',
			nichtGedrueckt: 'nicht gedrückt'
		}
	},
	alttext: {
		fehlt: 'Kein Alt-Text!',
		deko: 'Deko-Bild (alt="")',
		label: 'Alt: {text}',
		aria: 'Name: {text}'
	},
	befehle: {
		titel: 'Befehle',
		suche: 'Befehl suchen',
		hilfe: 'Tippen filtert. Pfeiltasten wählen, Enter führt aus, Escape schließt.',
		liste: 'Befehle',
		keine: 'Kein Befehl gefunden. Versuch ein anderes Wort.',
		anzahl: '{n} Befehle gefunden.',
		anzahl1: '1 Befehl gefunden.',
		schliessen: 'Befehle schließen',
		gruppen: { gehe: 'Gehe zu', sprache: 'Sprache', ansicht: 'Ansicht', werkzeuge: 'Werkzeuge' },
		ziele: [
			['#hauptinhalt', 'Nach oben'],
			['#prinzipien', 'Vier Prinzipien'],
			['#parcours', 'Parcours'],
			['#manifest', 'Manifest'],
			['#spielwiese', 'Spielwiese'],
			['#hoeren', 'Hörbeispiel'],
			['#fragen', 'Kritische Fragen'],
			['#glossar', 'Glossar']
		],
		sprache: 'Sprache wechseln: {name}',
		anfrage: 'Projekt anfragen',
		pruefen: 'Diese Seite automatisch prüfen',
		profil: 'Schnellprofil: {name}'
	},
	vorlesen: {
		region: 'Vorlesen',
		zurueck: 'Vorheriger Absatz',
		pause: 'Pause',
		weiter: 'Weiter vorlesen',
		vor: 'Nächster Absatz',
		tempo: 'Tempo',
		stopp: 'Vorlesen beenden',
		gestartet: 'Vorlesen gestartet.',
		markiert: 'Markierter Text wird vorgelesen.',
		beendet: 'Vorlesen beendet.',
		gehtNicht: 'Vorlesen geht gerade nicht. Prüfe, ob dein Gerät eine Sprachausgabe hat.',
		keinBrowser: 'Dein Browser kann nicht vorlesen.',
		einstellungen: 'Stimme und Tempo',
		akzent: 'Stimme und Akzent',
		andere: 'Ohne Region',
		langsam: 'langsam',
		schnell: 'schnell',
		status: 'Stimme: {stimme}. Tempo: {tempo}.',
		regionen: {
			DE: 'Deutschland',
			AT: 'Österreich',
			CH: 'Schweiz',
			LI: 'Liechtenstein',
			GB: 'Großbritannien',
			US: 'USA',
			AU: 'Australien',
			CA: 'Kanada',
			IE: 'Irland',
			IN: 'Indien',
			NZ: 'Neuseeland',
			ZA: 'Südafrika',
			SG: 'Singapur',
			FR: 'Frankreich',
			BE: 'Belgien',
			LU: 'Luxemburg',
			AL: 'Albanien',
			XK: 'Kosovo',
			MK: 'Nordmazedonien'
		}
	},
	parcours: {
		titel: 'Schaffst du das?',
		vorspann:
			'Sechs kleine Aufgaben, wie sie jeden Tag im Web vorkommen. Zuerst mit den Barrieren, die viele Websites noch haben. Dann machst du das Licht an: Barrierefreiheit. Wir messen die Zeit.',
		tablist: 'Aufgaben',
		aufgaben: [
			{
				id: 'kontrast',
				name: 'Blasser Code',
				adresse: 'shop.beispiel.al/gutschein',
				auftrag: 'Tippe den Gutscheincode ab und löse ihn ein.',
				einsicht:
					'Blasser, dünner Text sieht edel aus. Im Sonnenlicht, auf einem alten Handy oder mit schwachen Augen ist er einfach weg.'
			},
			{
				id: 'lesen',
				name: 'Textwand',
				adresse: 'shop.beispiel.al/agb',
				auftrag: 'Finde heraus: Wie viele Tage hast du Zeit für eine Rückgabe?',
				einsicht:
					'Eine Textwand kostet Kraft. Kurze Sätze und eine klare Struktur helfen allen. Besonders Menschen mit Legasthenie oder in einer fremden Sprache.'
			},
			{
				id: 'navigation',
				name: 'Verstecktes Menü',
				adresse: 'shop.beispiel.al',
				auftrag: 'Öffne die Seite „Kontakt“.',
				einsicht:
					'Ein Menü, das nur mit der Maus geht, sperrt alle aus, die mit Tastatur, Schalter oder Stimme surfen.'
			},
			{
				id: 'formular',
				name: 'Rätsel-Formular',
				adresse: 'shop.beispiel.al/konto',
				auftrag: 'Lege ein Passwort an, das die Seite annimmt.',
				einsicht:
					'Wer Regeln versteckt, lässt Menschen raten. Klare Hinweise geben ihnen die Kontrolle zurück.'
			},
			{
				id: 'zoom',
				name: 'Zoom 400 %',
				adresse: 'tickets.beispiel.al/konzert',
				auftrag:
					'Die Seite ist stark vergrößert, wie mit Zoom 400 %. Lege ein Ticket in den Warenkorb.',
				einsicht:
					'Viele Menschen vergrößern Seiten auf 200 oder 400 %. Eine starre Seite zwingt sie, seitwärts zu suchen. Eine flexible Seite ordnet sich einfach neu, in einer Spalte.'
			},
			{
				id: 'zeit',
				name: 'Zeitlimit',
				adresse: 'praxis.beispiel.al/termin',
				auftrag: 'Buche einen Termin in der Arztpraxis.',
				einsicht:
					'Ein Zeitlimit setzt alle unter Druck, die langsamer tippen, eine Assistenz nutzen oder kurz nachdenken. Mehr Zeit kostet die Seite nichts.'
			}
		],
		status0: 'noch offen',
		status1: 'einmal gemacht',
		status2: 'fertig',
		fenster: 'Aufgabenfenster: {aufgabe}',
		zeit: 'Zeit',
		dauerKurz: '{s} Sekunden',
		dauerLang: '{m} Minuten {s} Sekunden',
		dauerLang1: '1 Minute {s} Sekunden',
		starten: 'Aufgabe starten',
		startenLicht: 'Aufgabe mit Licht starten',
		nochmal: 'Noch einmal',
		mitLicht: 'Jetzt mit Licht',
		aufgeben: 'Aufgeben',
		geschafft: 'Geschafft in {zeit}.',
		aufgegebenText: 'Aufgegeben. Das ist in Ordnung.',
		keineFehler: 'Keine Fehlversuche',
		fehler1: '1 Fehlversuch',
		fehler: '{n} Fehlversuche',
		ansageStart: 'Die Zeit läuft. {auftrag}',
		ansageFertig: 'Geschafft in {zeit}.',
		ansageAufgegeben:
			'Aufgegeben. Das ist in Ordnung. Genau hier geben viele Menschen auf, jeden Tag.',
		ansageLichtAn: 'Licht an: Barrierefreiheit ist eingeschaltet.',
		ansageLichtAus: 'Licht aus: Die Barrieren sind wieder da.',
		licht: 'Licht an: Barrierefreiheit',
		lichtInfo: 'Dieselbe Aufgabe, ohne Barrieren. Die Zeit beginnt neu.',
		vergleichTitel: 'Dein Vergleich',
		mitBarrieren: 'Mit Barrieren',
		barrierefrei: 'Barrierefrei',
		offen: 'noch nicht gemacht',
		aufgegeben: 'aufgegeben',
		vergleich: 'Mit Licht warst du {x}-mal so schnell.',
		vergleichAufgegeben: 'Mit Barrieren ging es nicht. Mit Licht in {zeit}.',
		vergleichGleich:
			'Beide Male ähnlich schnell. Achte auf die Fehlversuche und darauf, wie es sich angefühlt hat.',
		gesamtTitel: 'Dein Ergebnis.',
		gesamt: 'Mit Barrieren hast du {a} gebraucht. Mit Licht nur {b}.',
		gesamtAufgegeben: 'Bei {n} Aufgaben ging es mit Barrieren gar nicht.',
		gesamtAufgegeben1: 'Bei 1 Aufgabe ging es mit Barrieren gar nicht.',
		gesamtText:
			'Für dich war das ein Test. Für viele Menschen ist es jeden Tag so. Barrierefreiheit nimmt den Stress weg und gibt die Freiheit zurück, Dinge selbst zu erledigen.',
		szenen: {
			kontrast: {
				text: 'Dein Gutscheincode:',
				srCode: 'Der Code lautet: {code}',
				label: 'Gutscheincode',
				platzhalter: 'Code',
				einloesen: 'Einlösen',
				vageFehler: 'Ungültig.',
				fehler: 'Der Code stimmt noch nicht. Prüf die Zeichen an Stelle {stellen}.',
				ok: 'Code eingelöst: 10 % Rabatt.'
			},
			lesen: {
				titel: 'Rückgabe',
				saetze: [
					['Du hast ', '14 Tage', ' Zeit für eine Rückgabe.'],
					['Die Frist beginnt, wenn das Paket bei dir ankommt.'],
					['Der Versand zurück ist kostenlos.']
				],
				weitereTitel: 'Andere Fristen',
				weitere: [
					'Lieferung: meist in 7 Tagen',
					'Ersatzteile bestellen: bis 30 Tage nach dem Kauf'
				],
				wand: 'ALLGEMEINE GESCHÄFTSBEDINGUNGEN § 7 Abs. 3 lit. b in Verbindung mit § 4: Sofern nicht abweichend vereinbart, erfolgt die Zustellung der bestellten Waren regelmäßig innerhalb von sieben (7) Werktagen nach Vertragsschluss, wobei Verzögerungen keinen Anspruch begründen; ein etwaiges Widerrufs- beziehungsweise Rückgaberecht ist vom Verbraucher binnen einer Frist von vierzehn (14) Kalendertagen ab dem Zeitpunkt des Erhalts der Ware in Textform auszuüben, wohingegen Ersatzteile und Zubehör im Rahmen der Nachbestellung bis zu dreißig (30) Tage nach dem ursprünglichen Kaufdatum unter Angabe der Rechnungsnummer angefordert werden können, soweit der Vorrat reicht und keine sonstigen Ausschlussgründe gemäß Ziffer 12 vorliegen.',
				frage: 'Wie viele Tage hast du Zeit für eine Rückgabe?',
				optionen: ['7 Tage', '14 Tage', '30 Tage'],
				falsch: 'Das stimmt nicht. Lies noch einmal genau.',
				vageFalsch: 'Falsch.',
				ok: 'Richtig: 14 Tage.'
			},
			navigation: {
				logo: 'Lumi Shop',
				menue: 'Menü vom Beispiel-Shop',
				links: ['Shop', 'Über uns', 'Hilfe', 'Kontakt'],
				mehr: 'Mehr',
				seiten: {
					start: 'Willkommen im Shop.',
					shop: 'Shop: Hier gibt es Tickets und Gutscheine.',
					ueber: 'Über uns: Ein kleiner Laden in Tirana.',
					hilfe: 'Hilfe: Fragen und Antworten.',
					kontakt: 'Kontakt: hallo@beispiel.al. Gefunden!'
				},
				tastaturHinweis:
					'Mit der Tastatur kommst du hier nicht weiter? Genau das ist die Barriere. Dann ist „Aufgeben“ die richtige Wahl.'
			},
			formular: {
				label: 'Passwort',
				platzhalter: 'Passwort',
				weiter: 'Konto anlegen',
				vageFehler: 'Fehler 0x3F: Eingabe ungültig.',
				regelHinweis:
					'Hinweis: Passwortrichtlinie gem. Ziffer 4.2 beachten (min. 10 Zeichen, Ziffer, Großbuchstabe, ohne Leerzeichen).',
				regelnTitel: 'Dein Passwort braucht:',
				regeln: ['mindestens 10 Zeichen', 'eine Zahl', 'einen Großbuchstaben', 'keine Leerzeichen'],
				fehlt: 'Es fehlt noch: {liste}.',
				erfuellt: 'erfüllt',
				offen: 'fehlt noch',
				zeigen: 'Passwort zeigen',
				verbergen: 'Passwort verbergen',
				ok: 'Konto angelegt. Willkommen!'
			},
			zoom: {
				zoom: 'Zoom 400 %',
				bereich: 'Ticket-Shop, stark vergrößert',
				logo: 'Lumi Tickets',
				werbung: 'Nur heute: 20 % Rabatt auf alles!',
				titel: 'Konzert im Amphitheater',
				text: 'Ein Abend mit Musik unter freiem Himmel. Einlass ab 19 Uhr. Freie Platzwahl.',
				preis: '2.500 Lek',
				anzahl: 'Anzahl',
				kaufen: 'In den Warenkorb',
				ok1: 'Im Warenkorb: 1 Ticket.',
				ok: 'Im Warenkorb: {n} Tickets.'
			},
			zeit: {
				praxis: 'Praxis am Park',
				keinLimit: 'Kein Zeitlimit',
				sitzung: 'Sitzung: {zeit}',
				abgelaufen: 'Sitzung abgelaufen. Bitte neu beginnen.',
				name: 'Name',
				email: 'E-Mail',
				email2: 'E-Mail wiederholen',
				termin: 'Termin',
				termine: ['Montag, 10:00 Uhr', 'Dienstag, 14:30 Uhr', 'Mittwoch, 9:00 Uhr'],
				buchen: 'Termin buchen',
				vageFehler: 'Eingabe fehlerhaft.',
				felder: ['Name', 'E-Mail mit @', 'Termin'],
				fehlt: 'Bitte noch ausfüllen: {liste}.',
				ok: 'Gebucht: {termin}. Bis bald!'
			}
		}
	},
	manifest: {
		titel: 'Wofür wir das machen.',
		saetze: [
			'Barrierefreiheit ist kein Extra.',
			'Sie ist der Moment, in dem niemand mehr fragen muss.',
			'Ein Mann kauft um Mitternacht selbst seine Fahrkarte.',
			'Eine Frau bucht selbst ihren Arzttermin.',
			'Ein Student schickt mit Screenreader selbst seine Bewerbung ab.',
			'Nicht, weil jemand hilft.',
			'Sondern weil die Seite richtig gebaut ist.',
			'Das ist Freiheit.',
			'Und sie beginnt im Code.'
		],
		gold: ['selbst', 'Freiheit', 'Code'],
		unterschrift: 'Punkto, Studio für barrierefreies Web'
	},
	spielwiese: {
		titel: 'Mach es kaputt.',
		vorspann:
			'Vier Bausteine, die es auf fast jeder Website gibt. Schalte einzelne Regeln aus und sieh sofort, was ein Screenreader dann noch weiß. Probier alles mit der Maus und mit der Tab-Taste.',
		tablist: 'Bausteine',
		tabs: [
			['knopf', 'Taste'],
			['formular', 'Formular'],
			['dialog', 'Dialog'],
			['akkordeon', 'Akkordeon']
		],
		regelnTitel: 'Regeln',
		regelnInfo:
			'Jede Regel kommt aus der WCAG. Schalte eine aus und teste den Baustein noch einmal.',
		stand: '{n} von {m} Regeln an',
		alleAn: 'Alle Regeln an',
		alleAus: 'Alle Regeln aus',
		ansageAlleAn: 'Alle Regeln an. Der Baustein ist barrierefrei.',
		ansageAlleAus: 'Alle Regeln aus. Der Baustein hat jetzt {n} Fehler.',
		heil: 'Barrierefrei',
		kaputt: '{n} Fehler eingebaut',
		kaputt1: '1 Fehler eingebaut',
		sieht: 'So sieht es ein Screenreader',
		sagt: 'Ein Screenreader sagt: „{text}“',
		sagtNichts: 'Ein Screenreader sagt hier nichts.',
		anhoeren: 'Anhören',
		rolle: 'Rolle',
		name: 'Name',
		zustand: 'Zustand',
		beschreibung: 'Beschreibung',
		tastatur: 'Tastatur',
		keineRolle: 'keine',
		keinName: 'kein Name',
		keinZustand: 'keiner',
		keineBeschreibung: 'keine',
		erreichbar: 'mit Tab erreichbar',
		nichtErreichbar: 'mit Tab nicht erreichbar',
		quellen: {
			'aria-labelledby': 'aus aria-labelledby',
			'aria-label': 'aus aria-label',
			value: 'aus value',
			label: 'aus dem <label>',
			alt: 'aus alt',
			legend: 'aus der <legend>',
			inhalt: 'aus dem Text im Element',
			title: 'aus title (schwach)',
			placeholder: 'nur aus dem Platzhalter (schwach)'
		},
		code: 'HTML-Code ansehen',
		codeInfo: 'Live aus der Seite gelesen. Er ändert sich mit jedem Schalter.',
		knopf: {
			kopf: 'Taste mit Symbol',
			hinweis: 'Klick auf das Herz. Oder geh mit Tab hin und drück die Leertaste.',
			name: 'Merken',
			gemerkt: 'Gemerkt',
			nichtGemerkt: 'Nicht gemerkt',
			regeln: [
				{
					id: 'element',
					name: 'Echtes <button>',
					text: 'Sonst kommt man mit Tab nicht hin. Auch Enter und Leertaste tun nichts.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'name',
					name: 'Name für Screenreader',
					text: 'Ein Herz ohne Text heißt sonst nur „Taste“. aria-label gibt ihm den Namen „Merken“.',
					wcag: '4.1.2'
				},
				{
					id: 'zustand',
					name: 'Zustand ansagen',
					text: 'aria-pressed sagt „gedrückt“ oder „nicht gedrückt“. Die Farbe sieht ein Screenreader nicht.',
					wcag: '4.1.2'
				},
				{
					id: 'fokus',
					name: 'Sichtbarer Fokus',
					text: 'Ein Rahmen zeigt, wo die Tastatur gerade ist.',
					wcag: '2.4.7'
				},
				{
					id: 'groesse',
					name: 'Groß genug',
					text: 'Mindestens 24 mal 24 Pixel. Gut für zittrige Hände und kleine Bildschirme.',
					wcag: '2.5.8'
				}
			]
		},
		formular: {
			kopf: 'Formular mit Fehlermeldung',
			hinweis: 'Schick das Formular leer ab oder schreib eine Adresse ohne @.',
			titel: 'Newsletter',
			label: 'E-Mail-Adresse',
			platzhalter: 'E-Mail',
			knopf: 'Anmelden',
			fehlerLeer: 'Bitte gib deine E-Mail-Adresse ein.',
			fehlerAt: 'Es fehlt ein @. Zum Beispiel: name@mail.al',
			fehlerFormat: 'Das ist keine gültige E-Mail-Adresse. Zum Beispiel: name@mail.al',
			danke: 'Danke! Das war nur ein Test. Wir schicken nichts.',
			regeln: [
				{
					id: 'label',
					name: 'Sichtbares Label',
					text: 'Ein Platzhalter verschwindet beim Tippen. Ein Label bleibt stehen.',
					wcag: '1.3.1, 3.3.2'
				},
				{
					id: 'text',
					name: 'Fehler als Text',
					text: 'Nur ein roter Rand reicht nicht. Nicht jeder sieht Rot.',
					wcag: '1.4.1, 3.3.1'
				},
				{
					id: 'verknuepft',
					name: 'Fehler am Feld',
					text: 'aria-invalid und aria-describedby: Der Screenreader liest den Fehler direkt beim Feld vor.',
					wcag: '1.3.1, 3.3.1'
				},
				{
					id: 'ansage',
					name: 'Fokus zum Fehler',
					text: 'Nach dem Abschicken springt der Fokus ins Feld. Sonst merkt niemand den Fehler.',
					wcag: '3.3.1, 4.1.3'
				},
				{
					id: 'autocomplete',
					name: 'Autovervollständigen',
					text: 'autocomplete="email": Der Browser kann die Adresse selbst eintragen.',
					wcag: '1.3.5'
				}
			]
		},
		dialog: {
			kopf: 'Dialog zum Bestätigen',
			hinweis: 'Öffne den Dialog mit Enter. Drück dann Tab, Shift + Tab und Escape.',
			oeffnen: 'Newsletter abbestellen',
			titel: 'Newsletter abbestellen?',
			text: 'Du bekommst dann keine Mails mehr von uns.',
			abbrechen: 'Abbrechen',
			bestaetigen: 'Ja, abbestellen',
			erledigt: 'Abbestellt. Das war nur ein Test.',
			abgebrochen: 'Nichts passiert. Du bist noch angemeldet.',
			fokusWeg: 'Der Fokus ist weg. Screenreader springen jetzt oft an den Anfang der Seite.',
			regeln: [
				{
					id: 'rolle',
					name: 'Rolle und Titel',
					text: 'role="dialog", aria-modal und ein Titel. So weiß jeder, dass ein Fenster offen ist.',
					wcag: '1.3.1, 4.1.2'
				},
				{
					id: 'hinein',
					name: 'Fokus springt hinein',
					text: 'Sonst bleibt der Fokus hinter dem Fenster stehen.',
					wcag: '2.4.3'
				},
				{
					id: 'falle',
					name: 'Fokus bleibt drin',
					text: 'Tab geht im Kreis durch das Fenster und nicht auf die Seite dahinter.',
					wcag: '2.4.3'
				},
				{
					id: 'escape',
					name: 'Escape schließt',
					text: 'Der schnelle Weg hinaus, ganz ohne Maus.',
					wcag: '2.1.1'
				},
				{
					id: 'zurueck',
					name: 'Fokus kehrt zurück',
					text: 'Nach dem Schließen geht es dort weiter, wo man war.',
					wcag: '2.4.3'
				}
			]
		},
		akkordeon: {
			kopf: 'Akkordeon mit drei Fragen',
			hinweis: 'Öffne die Fragen mit Klick, Enter oder Leertaste.',
			titel: 'Häufige Fragen',
			pfeil: 'Pfeil nach unten',
			eintraege: [
				[
					'Wie lange dauert ein Check?',
					'Meist eine Woche. Danach bekommst du einen Bericht mit allen Fehlern.'
				],
				['Was kostet das?', 'Das hängt von der Größe der Seite ab. Frag uns einfach.'],
				[
					'Muss meine Seite barrierefrei sein?',
					'In der EU für viele Shops und Online-Dienste ja, seit Juni 2025.'
				]
			],
			regeln: [
				{
					id: 'taste',
					name: 'Echte Taste',
					text: 'Der Kopf ist ein button. So geht er mit Tab, Enter und Leertaste.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'zustand',
					name: 'Zustand ansagen',
					text: 'aria-expanded sagt „erweitert“ oder „reduziert“.',
					wcag: '4.1.2'
				},
				{
					id: 'ueberschrift',
					name: 'In einer Überschrift',
					text: 'Screenreader springen mit der Taste H von Überschrift zu Überschrift.',
					wcag: '1.3.1, 2.4.6'
				},
				{
					id: 'symbol',
					name: 'Pfeil versteckt',
					text: 'aria-hidden am Pfeil. Sonst liest der Screenreader „Pfeil nach unten“ mit.',
					wcag: '1.1.1'
				},
				{
					id: 'fokus',
					name: 'Sichtbarer Fokus',
					text: 'Ein Rahmen zeigt, wo die Tastatur gerade ist.',
					wcag: '2.4.7'
				}
			]
		}
	},
	screenreader: {
		name: 'Screenreader-Simulator',
		start: 'Screenreader-Simulator starten',
		beenden: 'Simulator beenden',
		vorhang: 'Bildschirm schwarz',
		vorhangText:
			'Der Bildschirm ist aus. So benutzen viele blinde Menschen das Web: nur mit Tastatur und Sprache.',
		intro:
			'Screenreader-Simulator an. Der Bildschirm ist schwarz. Drück Tab, H für Überschriften oder Pfeil nach unten zum Lesen. Escape beendet.',
		ende: 'Screenreader-Simulator aus.',
		tastenTitel: 'Tasten im Simulator',
		tasten: [
			['Tab', 'nächstes Element'],
			['H', 'Überschrift'],
			['D', 'Bereich'],
			['K', 'Link'],
			['↓ ↑', 'lesen'],
			['Shift', 'rückwärts'],
			['Strg', 'still'],
			['Esc', 'beenden']
		],
		keineUeberschrift: 'Keine weitere Überschrift.',
		keinBereich: 'Kein weiterer Bereich.',
		keinLink: 'Kein weiterer Link.',
		seitenEnde: 'Ende der Seite.',
		seitenAnfang: 'Anfang der Seite.',
		keineStimme:
			'Dein Gerät hat keine Sprachausgabe. Hier steht, was ein Screenreader sagen würde.',
		erleben: {
			titel: 'Und ganz ohne Bildschirm?',
			text: 'Der Simulator macht den Bildschirm schwarz und liest vor, was ein Screenreader sagt. Du findest dich nur mit Tastatur und Ohren zurecht. Mit Escape kommst du jederzeit zurück.',
			mobil: 'Am besten mit einer echten Tastatur.'
		}
	},
	schalter: { an: 'an', aus: 'aus' },
	infotipp: { frage: 'Was heißt {begriff}?' }
};
