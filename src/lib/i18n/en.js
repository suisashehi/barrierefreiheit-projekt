// All texts of the home page in English. Same structure as de.js.

export default {
	meta: {
		titel: 'Punkto | Studio for an accessible web',
		beschreibung:
			'Punkto is a studio for an accessible web. Experience how people with disabilities see the web, check your contrast and watch a page go from 19 to 100 points.',
		locale: 'en-GB',
		prozent: '%',
		zuEins: 'to 1',
		// Monate selbst, weil nicht jeder Browser alle Sprachen kennt (Chrome hat kein Albanisch)
		monate: [
			'January',
			'February',
			'March',
			'April',
			'May',
			'June',
			'July',
			'August',
			'September',
			'October',
			'November',
			'December'
		],
		datum: '{t} {m} {j}'
	},
	sprunglinks: {
		label: 'Skip links',
		inhalt: 'Skip to main content',
		navigation: 'Skip to navigation',
		kontakt: 'Skip to contact'
	},
	kopf: {
		startseite: 'Punkto, home page',
		menue: 'Menu',
		hauptmenue: 'Main menu',
		sprache: 'Language',
		links: [
			['#reparatur', 'Repair'],
			['#erleben', 'Experience'],
			['#kontrast', 'Contrast'],
			['#check', 'Check'],
			['#studio', 'Studio'],
			['#labor', 'Lab'],
			['#kontakt', 'Contact']
		]
	},
	held: {
		kicker: 'Punkto, the studio for a web without barriers',
		zeilen: [['The', 'web'], ['belongs', 'to'], ['everyone.']],
		braille: 'the web belongs to everyone.',
		brailleHinweis: 'Above: the same sentence in braille.',
		textVor:
			'Accessible means: every person can use a website. With a mouse or a keyboard, with glasses or with a',
		textNach: '.',
		screenreader: 'screen reader',
		screenreaderInfo:
			'A program that reads the page aloud for blind people. For every element it says the name, the role and the state.',
		cta1: 'Watch the repair',
		cta2: 'Start a project',
		nochmal: 'Show the Tab tour again',
		hinweis: 'Your turn: press the Tab key.'
	},
	reparatur: {
		titel: 'A page gets well.',
		vorspann:
			'This ticket page has 6 typical errors and only {n} out of 100 points. Keep scrolling or use the buttons below the window. With every step we fix one error.',
		punkte: '{n} out of 100 points.',
		urteile: [
			'The page is broken.',
			'The page is better.',
			'The page is almost good.',
			'The page is accessible.'
		],
		start: 'Start: broken',
		schritt: 'Step {n} of 6',
		zurueck: 'Back',
		weiter: 'Next',
		ansageStart: 'Broken page, {n} out of 100 points.',
		ansageSchritt: 'Step {n}: {titel}. {punkte} out of 100 points.',
		vorher: 'Before',
		nachher: 'After',
		danach: 'After this: {n} out of 100 points.',
		schrittSr: 'Step {n}:',
		repariert: 'WCAG {wcag}: {titel} fixed',
		mock: {
			adresse: 'kino-lumi.al/tickets',
			film: 'Night Train to Durrës',
			zeit: 'Today, 8:15 pm, Screen 1',
			name: 'Your name',
			namePlatz: 'Name',
			nameWert: 'Suisa',
			email: 'Email',
			emailWert: 'suisa.mail.al',
			fehler: 'The @ is missing. For example: name@mail.al',
			knopf: 'Book now',
			altSchlecht: '"IMG_2041.jpg"',
			altGut: '"A train travels across a plain at night."'
		},
		schritte: [
			{
				titel: 'Contrast',
				wcag: '1.4.3',
				punkte: 34,
				vorher: 'Light grey text on white. The contrast is only 1.9 to 1.',
				nachher: 'The text is dark now: 19 to 1. At least 4.5 to 1 is required.'
			},
			{
				titel: 'Size and zoom',
				wcag: '1.4.4, 1.4.10',
				punkte: 48,
				vorher: 'The text is 11 pixels small and fixed.',
				nachher: 'The text uses rem. It grows with zoom and wraps cleanly.'
			},
			{
				titel: 'Alt text',
				wcag: '1.1.1',
				punkte: 62,
				vorher: 'For the poster, the screen reader only says "IMG_2041.jpg".',
				nachher: 'Now it says what you can see: a train travelling across a plain at night.'
			},
			{
				titel: 'Labels',
				wcag: '1.3.1, 3.3.2',
				punkte: 75,
				vorher: 'The field only has a grey placeholder. It disappears when you type.',
				nachher: 'A real label sits above every field and stays there.'
			},
			{
				titel: 'Keyboard and focus',
				wcag: '2.1.1, 2.4.7',
				punkte: 88,
				vorher: 'The button is a div. You cannot reach it with the Tab key.',
				nachher: 'A real button. The yellow ring shows where you are.'
			},
			{
				titel: 'Error message',
				wcag: '1.4.1, 3.3.1',
				punkte: 100,
				vorher: 'Only a red border shows the error. If you cannot see red well, you miss it.',
				nachher: 'An icon and a sentence say what is wrong and how to fix it.'
			}
		]
	},
	warum: {
		titel: 'Why it matters.',
		vorspann:
			'Accessibility is not an extra for a few people. It affects many people, almost every website and, since 2025, the law.',
		wer: {
			titel: 'Who is it for?',
			text: 'of all people live with a disability. That is about 1.3 billion, or 1 in 6.',
			quelle: 'Source: WHO, 2023',
			faelle: [
				['Permanent:', 'blind, deaf, one arm'],
				['Temporary:', 'arm in a cast, after surgery'],
				['Situational:', 'baby in your arm, sun on your phone']
			]
		},
		web: {
			titel: 'The web today',
			text: 'of the top 1 million home pages have detectable errors.',
			quelle: 'Source: WebAIM Million, 2026'
		},
		gesetz: {
			titel: 'The law',
			text: 'Since this day, online shops, e-tickets and online banking in the EU must be accessible (European Accessibility Act). In Germany the law is called BFSG, in Austria BaFG.'
		},
		fehler: {
			titel: 'The 6 most common errors',
			namen: [
				'Low contrast',
				'Images without alt text',
				'Fields without a label',
				'Empty links',
				'Empty buttons',
				'No language set'
			],
			beschriftung:
				'Share of home pages with this error. 96% of all errors found belong to these 6 types.',
			tabelle: 'Show as a table',
			tabellenTitel: 'The 6 most common errors on home pages, WebAIM 2026',
			spalteFehler: 'Error',
			spalteSeiten: 'Home pages',
			hoeren: 'Listen to the chart',
			hoerenStopp: 'Stop listening',
			erkunden: 'Hear one bar at a time',
			wert: '{i} of {m}: {name}, {wert}',
			hoerenInfo:
				'A high tone means many home pages. This way you can hear the shape of the chart without seeing it. This is called sonification.'
		},
		zitat: {
			titel: 'The idea of the web',
			uebersetzung: '',
			quelle: 'Tim Berners-Lee, inventor of the World Wide Web'
		}
	},
	erleben: {
		titel: 'Experience it yourself.',
		vorspann:
			'Pick a disability and use the small ticket page. Then switch on the Accessibility Shield and see what changes.',
		legende: 'Choose a disability',
		loesung: 'Suisa Shehi Accessibility Shield',
		schildKurz: 'Shield on',
		loesungInfo: 'The disability stays. Only the page gets better.',
		ansageArt: 'Simulation: {name}.',
		ansageLoesung: 'Accessibility Shield {an}.',
		an: 'on',
		aus: 'off',
		wasIst: 'What happens?',
		wasHilft: 'What helps?',
		vereinfacht: 'A simplified simulation. Everybody experiences this differently.',
		bewegungAus: 'Motion is off. So nothing shakes or jumps here, it is only described.',
		buehne: 'Example page',
		tunnelHinweis: 'Move the mouse over the page or Tab through the elements.',
		arten: [
			{
				id: 'sehen',
				name: 'Low vision',
				kurz: 'Everything is blurry',
				info: 'Many people see blurry, even with glasses. Small grey text becomes unreadable.',
				hilft: 'Larger text and strong contrast. Zoom up to 400% without sideways scrolling.',
				wcag: 'WCAG 1.4.3, 1.4.4'
			},
			{
				id: 'protan',
				name: 'Red blindness (protanopia)',
				kurz: 'Red looks dark and like green',
				info: 'About one in a hundred men hardly sees red. Red warnings look dark, almost like green or brown.',
				hilft: 'Colour plus word plus icon. Never show warnings in red alone.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'farbe',
				name: 'Green blindness (deuteranopia)',
				kurz: 'Red and green look the same',
				info: 'About one in twelve men can hardly tell red from green. Traffic light colours alone tell him nothing.',
				hilft: 'Colour plus word plus icon. The status is clear even without colour.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'blaugelb',
				name: 'Blue-yellow blindness (tritanopia)',
				kurz: 'Blue and green look the same',
				info: 'This type is rare. Blue and green are hard to tell apart, orange and red look alike.',
				hilft: 'Colour plus word plus icon. Never colour alone.',
				wcag: 'WCAG 1.4.1, 1.4.11'
			},
			{
				id: 'tunnel',
				name: 'Tunnel vision (glaucoma)',
				kurz: 'Only the centre is visible',
				info: 'With glaucoma you only see a small circle. Things at the edge get missed.',
				hilft:
					'Everything important stays together, in a clear order. Nothing important sits at the edge.',
				wcag: 'WCAG 1.3.2, 2.4.3'
			},
			{
				id: 'makula',
				name: 'Macular degeneration',
				kurz: 'The centre is missing',
				info: 'This disease becomes more common with age. Exactly where you look there is a dark, blurry spot. Reading becomes very hard.',
				hilft:
					'Large text, strong contrast, zoom without sideways scrolling. Reading aloud and a clear order help a lot.',
				wcag: 'WCAG 1.4.4, 1.4.10'
			},
			{
				id: 'legasthenie',
				name: 'Dyslexia',
				kurz: 'Letters jump around',
				info: 'People with dyslexia read more slowly. Tight lines and long words make it harder.',
				hilft: 'Short sentences, more spacing, left aligned, letters that are easy to tell apart.',
				wcag: 'WCAG 1.4.8, 1.4.12'
			},
			{
				id: 'zittern',
				name: 'Tremor',
				kurz: 'The hand is shaky',
				info: 'With Parkinson’s or after a stroke, small targets are hard to hit.',
				hilft:
					'Large targets with space between them, at least 24 pixels. And everything works with the keyboard.',
				wcag: 'WCAG 2.5.8, 2.1.1'
			}
		],
		demo: {
			titel: 'Night Train to Durrës',
			text: 'A train travels through the night. Two strangers talk about their lives until morning.',
			heute: 'Today',
			zeiten: [
				['5:30 pm', 'frei'],
				['8:15 pm', 'voll'],
				['10:00 pm', 'aus']
			],
			status: { frei: 'available', voll: 'almost full', aus: 'sold out' },
			legende: 'Green means available, orange almost full, red sold out.',
			email: 'Email',
			buchen: 'Book',
			abbrechen: 'Cancel',
			aufgabe: 'Task: click "Book" 3 times.',
			treffer: 'Hits',
			daneben: 'Misses',
			geschafft: 'Done! 3 hits.',
			tastatur: 'With the keyboard you always hit: Tab, then Enter.',
			nochmal: 'Again',
			textSchwer:
				'In this exceptionally atmospheric literary adaptation, two completely unacquainted travellers encounter one another during an overnight railway journey and reveal their respective life stories to each other until daybreak.',
			gebucht: 'Booked! This is an example, not a real ticket.',
			abgebrochen: 'Nothing booked.'
		}
	},
	kontrast: {
		titel: 'Contrast checker.',
		vorspann:
			'Check your own colours. The checker calculates like the WCAG and tells you right away if your text is easy to read.',
		textfarbe: 'Text colour',
		hintergrund: 'Background',
		hexHinweis: 'Hex code, for example #F2C14E',
		waehler: 'Pick a colour',
		tauschen: 'Swap colours',
		beispiele: 'Examples',
		presets: [
			['Grey on white', '#9A9AA8', '#FFFFFF'],
			['Yellow on blue', '#FFE500', '#2323E6'],
			['White on orange', '#FFFFFF', '#F28C28'],
			['Ink on paper', '#0C0A09', '#FAFAF9']
		],
		ergebnis: 'Result',
		stufen: [
			['aa', 'AA, normal text', 4.5],
			['aaGross', 'AA, large text', 3],
			['aaa', 'AAA, normal text', 7],
			['aaaGross', 'AAA, large text', 4.5],
			['ui', 'Controls and graphics', 3]
		],
		bestanden: 'pass',
		nicht: 'fail',
		vorschau: 'Preview',
		normal: 'This is what normal text looks like. It must be easy to read.',
		gross: 'Large text, 24 pixels',
		taste: 'Button',
		vorschlagTitel: 'Suggestion',
		vorschlag: 'This text colour passes {stufe}: {farbe}, {wert} to 1.',
		uebernehmen: 'Apply',
		allesGut: 'Everything passes. You can use these colours anywhere.',
		ungueltig: 'Please enter a hex code with 6 characters, for example #1A2B3C.',
		ansage: 'Contrast {wert} to 1. {aa}, {aaa}.',
		aaBestanden: 'AA passes',
		aaNicht: 'AA fails',
		aaaBestanden: 'AAA passes',
		aaaNicht: 'AAA fails',
		uebernommen: 'Suggestion applied.'
	},
	prinzipien: {
		titel: 'Four principles.',
		vorspann:
			'The WCAG are the rules for accessibility on the web. They stand on four pillars. Tip: these tabs also work with the arrow keys.',
		tablist: 'Principles of the WCAG',
		tabs: [
			['wahrnehmbar', 'P', 'Perceivable'],
			['bedienbar', 'O', 'Operable'],
			['verstaendlich', 'U', 'Understandable'],
			['robust', 'R', 'Robust']
		],
		wahrnehmbar: {
			titel: 'Everybody can see or hear the content',
			text: 'Images need alt text, videos need captions. Text needs enough contrast: at least 4.5 to 1, for level AAA even 7 to 1.',
			link: 'Go to the contrast checker'
		},
		bedienbar: {
			titel: 'Everything works without a mouse',
			text: 'Many people only use the keyboard. Every website must understand these keys:',
			tasten: [
				[['Tab'], 'to the next element'],
				[['Shift', 'Tab'], 'back'],
				[['Enter'], 'open a link, press a button'],
				[['Space'], 'press a button, tick a box'],
				[['←', '→'], 'move through tabs, lists and sliders'],
				[['Esc'], 'close windows and menus']
			]
		},
		verstaendlich: {
			titel: 'Clear language, clear errors',
			text: 'Short sentences help everybody. This is the same message, hard and easy:',
			schwer: 'Hard',
			leicht: 'Easy',
			schwerText:
				'Utilisation of the cancellation option is permissible subject to the time limits set out in clause 4.2 of the terms and conditions.',
			leichtText:
				'You can cancel your ticket up to 1 hour before the film. You get your money back.'
		},
		robust: {
			titel: 'Clean code for every program',
			text: 'Screen readers read the code, not the design. A real button brings everything with it.',
			falsch: 'Wrong',
			richtig: 'Right',
			wort: 'Next',
			falschText: 'Mouse only. The screen reader only says "Next".',
			richtigText: 'Tab, Enter and Space work. You hear "Next, button".'
		}
	},
	check: {
		titel: 'How accessible is your site?',
		vorspann:
			'Tick what your website can already do. The score updates right away. Below, you can test this page or your own code automatically.',
		listeTitel: 'Checklist',
		wieTesten: 'How to test it',
		punkte: [
			[
				'wahrnehmbar',
				'Every image has a fitting alt text or alt="".',
				'Go over every image with a screen reader. Do you hear what matters?',
				'1.1.1'
			],
			[
				'wahrnehmbar',
				'Videos have captions, audio has a transcript.',
				'Turn the sound off. Do you still understand everything?',
				'1.2.2'
			],
			[
				'wahrnehmbar',
				'Text has a contrast of at least 4.5 to 1.',
				'Check your colours with the contrast checker on this page.',
				'1.4.3'
			],
			[
				'wahrnehmbar',
				'Information is not shown by colour alone.',
				'Choose "No colours" in the cockpit. Is everything still clear?',
				'1.4.1'
			],
			[
				'bedienbar',
				'Everything works with the keyboard.',
				'Put the mouse away. Can you get everywhere with Tab, Enter and Escape?',
				'2.1.1'
			],
			[
				'bedienbar',
				'The focus is always easy to see.',
				'Press Tab several times. Do you always see where you are?',
				'2.4.7'
			],
			[
				'bedienbar',
				'There is a skip link to the content.',
				'Load the page and press Tab once. Does "Skip to main content" come first?',
				'2.4.1'
			],
			[
				'bedienbar',
				'Nothing flashes, motion can be stopped.',
				'Turn on "Reduce motion" in your system. Does everything stand still?',
				'2.2.2, 2.3.1'
			],
			[
				'verstaendlich',
				'The language of the page is set.',
				'Look at the code: does the <html> element have a lang attribute?',
				'3.1.1'
			],
			[
				'verstaendlich',
				'Every form field has a visible label.',
				'Fill in the form. Do you know what goes into every field?',
				'3.3.2'
			],
			[
				'verstaendlich',
				'Errors are explained in text.',
				'Send the form empty. Does it say what is wrong and how to fix it?',
				'3.3.1'
			],
			[
				'robust',
				'Buttons and links have a clear name.',
				'Listen to the list of all links in a screen reader. Is every link clear on its own?',
				'2.4.4, 4.1.2'
			],
			[
				'robust',
				'Tested with a real screen reader.',
				'Test with NVDA (Windows) or VoiceOver (Mac and iPhone).',
				'4.1.2'
			]
		],
		score: 'Score',
		vonHundert: 'out of 100',
		erfuellt: '{n} of {gesamt} done',
		stufen: ['Many barriers left', 'On a good way', 'Almost there', 'Excellent'],
		ansage: 'Score {n} out of 100. {stufe}.',
		leeren: 'Clear the checklist',
		autoTitel: 'Automatic quick test',
		autoText:
			'Checks 10 rules that a program can detect. Everything else can only be checked by a person.',
		dieseSeite: 'Test this page',
		eigenerCode: 'Test your own HTML code',
		codeLabel: 'Your HTML code',
		codeHinweis: 'Paste the code of a page. It is only checked in your browser and never sent.',
		beispiel: 'Insert an example with errors',
		beispielCode:
			'<html>\n<head><title></title></head>\n<body>\n  <div class="logo"><img src="logo.png"></div>\n  <h3>Welcome</h3>\n  <input placeholder="Email">\n  <button><svg viewBox="0 0 24 24"></svg></button>\n  <a href="/more"></a>\n</body>\n</html>',
		codePruefen: 'Check the code',
		codeLeer: 'Paste some HTML code first.',
		ergebnisSeite: 'Result for this page',
		ergebnisCode: 'Result for your code',
		bestanden: '{n} of {gesamt} rules passed',
		ansageAuto: 'Quick test done: {n} of {gesamt} rules passed.',
		stellen: '{n} places',
		stelle: '1 place',
		ok: 'passed',
		nichtOk: 'failed',
		regeln: [
			['titel', 'The page has a title'],
			['lang', 'The language is set'],
			['h1', 'Exactly one main heading (h1)'],
			['ebenen', 'No skipped heading levels'],
			['alt', 'Images have alt text'],
			['tasten', 'Buttons have a name'],
			['links', 'Links have a name'],
			['labels', 'Form fields have a label'],
			['sprung', 'There is a skip link'],
			['bereiche', 'Regions header, nav, main and footer']
		],
		grenze:
			'Automatic tests only find some of the problems. Always test with a keyboard and a screen reader too.'
	},
	erklaerung: {
		titel: 'Accessibility statement',
		text: 'Your check becomes a draft. Everything you have not ticked yet is listed as a known gap. Under the European Accessibility Act, many online shops and services must publish such a statement.',
		hinweis: 'A draft, not legal advice. Have it checked before you publish it.',
		name: 'Website name',
		url: 'Address',
		urlHinweis: 'For example https://shop.beispiel.al',
		email: 'Email for feedback',
		stand: 'How well does the site meet WCAG 2.2 AA?',
		standInfo: 'Suggested from your score: {n} out of 100.',
		stati: ['Fully', 'Partially', 'Not yet'],
		methode: 'How was it tested?',
		methoden: ['Self-assessment', 'Expert evaluation'],
		vorschau: 'Preview',
		kopieren: 'Copy text',
		kopiert: 'The statement has been copied.',
		speichern: 'Save as text file',
		datei: 'accessibility-statement.txt',
		gespeichert: 'The file has been saved.',
		vorlage: {
			titel: 'Accessibility statement',
			einleitung:
				'{name} aims to be usable by everyone: with a mouse, keyboard, screen reader or magnification. It is based on WCAG 2.2 (level AA), the standard EN 301 549 and the European Accessibility Act (EAA).',
			standTitel: 'Compliance status',
			stand: [
				'This website fully meets WCAG 2.2 AA.',
				'This website partially meets WCAG 2.2 AA.',
				'This website does not yet meet WCAG 2.2 AA.'
			],
			lueckenTitel: 'Known gaps',
			keineLuecken: 'We are not aware of any gaps at the moment.',
			lueckenText: 'These points are not solved yet. We are working on them:',
			pruefungTitel: 'How we tested',
			pruefung: '{methode} on {datum}.',
			kontaktTitel: 'Feedback and contact',
			kontakt:
				'Something does not work for you? Write to us at {email}. We will answer as soon as possible and help you in another way.',
			kontaktOhne:
				'Something does not work for you? Write to us through our contact form. We will answer as soon as possible and help you in another way.',
			durchsetzungTitel: 'If there is no solution',
			durchsetzung:
				'If you do not get a satisfactory answer, you can contact the responsible market surveillance authority.',
			standardName: 'This website'
		}
	},
	studio: {
		titel: 'The studio.',
		vorspann:
			'Punkto builds websites that everybody can use. With a mouse, a keyboard, a voice or a screen reader.',
		name: {
			titel: 'Why Punkto?',
			text: 'Punkto comes from “Punkt”, the German word for dot. In braille, six dots make one letter. With focus, one dot shows where you are. Small dots make a web for everyone.'
		},
		mission: {
			titel: 'Our mission',
			text: 'Accessibility from the first sketch. No overlay, no excuses. Beautiful and usable belong together.'
		},
		arbeit: {
			titel: 'How we work',
			schritte: [
				['Check', 'With keyboard, screen reader and disabled people.'],
				['Design', 'Contrast, clear language and large targets from the start.'],
				['Build', 'Semantic HTML first, ARIA only when needed.'],
				['Support', 'Training and an honest accessibility statement.']
			]
		},
		werte: {
			titel: 'What matters to us',
			liste: [
				['Nothing about us without us.', 'We test with the people we build for.'],
				['Honest, not perfect.', 'We say what is still missing.'],
				['Beautiful and accessible.', 'That is not a contradiction.']
			]
		},
		team: {
			titel: 'Who is behind it',
			text: 'Idea, brand, design, code and copy: {autor}.'
		},
		anfragen: 'Start a project'
	},
	labor: {
		titel: 'One cinema, two versions.',
		vorspann:
			'Our live lab is a fictional cinema, our example client. The before version has typical errors, the after version is accessible. At the bottom of every page there is a yellow bar with a report, a screen reader and a screen curtain.',
		sprachHinweis: 'The lab pages are in German. They show a German cinema website.',
		punkte: 'out of 100 points',
		oeffnen: 'Open the {titel} version',
		versionen: [
			{
				pfad: '/vorher',
				titel: 'Before',
				punkte: 19,
				text: 'This is how many pages are built: beautiful, but mouse only. Plus 6 dark patterns at the checkout.',
				warnung:
					'Warning: on purpose, this page has scrolling text and a field that blinks once per second. With "Animations off" in the cockpit everything stops.',
				bild: '/vergleich/tastatur-vorher.webp',
				alt: 'Preview of the before version with red marks on elements that only work with a mouse.'
			},
			{
				pfad: '/nachher',
				titel: 'After',
				punkte: 100,
				text: 'The same design, but accessible to WCAG 2.2 AA. You can book with a keyboard and a screen reader.',
				warnung: '',
				bild: '/vergleich/tastatur-nachher.webp',
				alt: 'Preview of the after version with the Tab path through all films.'
			}
		],
		vergleichTitel: 'Compare with the slider',
		vergleich: {
			legende: 'What do you want to compare?',
			vorher: 'Before',
			nachher: 'After',
			regler: 'Compare before and after',
			wert: '{n} percent of before visible'
		},
		vergleiche: [
			{
				id: 'sehen',
				titel: 'With green blindness',
				altVorher:
					'Before, with green blindness: all seats have almost the same colour. You cannot see which ones are free.',
				altNachher:
					'After, with green blindness: taken seats have stripes and an X. Free seats are empty, wheelchair spaces have an icon.',
				text: 'About one in twelve men has red-green colour blindness. Before, only colour shows if a seat is free. After, shape and pattern show it.'
			},
			{
				id: 'tastatur',
				titel: 'With the keyboard',
				altVorher:
					'Before: red frames show everything that only works with a mouse. You cannot reach the films and times with Tab.',
				altNachher:
					'After: a yellow numbered path leads through all films and times with the Tab key.',
				text: 'Many people do not use a mouse. Before, the films are out of reach for them. After, the Tab key leads through everything.'
			},
			{
				id: 'screenreader',
				titel: 'With a screen reader',
				altVorher:
					'Before, in the screen reader: the logo is called logo-lumi.svg and the marquee is read letter by letter.',
				altNachher:
					'After, in the screen reader: a clear list with banner, navigation, links and headings.',
				text: 'A screen reader does not see design. Before, you hear file names and single letters. After, a clear structure.'
			}
		]
	},
	hoeren: {
		titel: 'Have a listen.',
		vorspann:
			'This is roughly how a screen reader sounds on the after page. For every element it says the name, the role and the state. The voice comes straight from your browser.',
		abspielen: 'Play',
		anhalten: 'Stop',
		leer: 'The captions appear here.',
		transkript: 'Transcript',
		zeilen: [
			'Kino Lumi: programme and tickets. Web page.',
			'Skip to content, link.',
			'Main menu, navigation, list, 4 items.',
			'This week at Kino Lumi, heading level 1.',
			'Night Train to Durrës at 8:15 pm, button, selected.',
			'Row C, seat 5, button, not selected.',
			'Seat C5 selected. 1 seat, 8 euros.'
		]
	},
	stimme: {
		eingebaut: 'Voice: eSpeak NG, built into the page (like in the NVDA screen reader)',
		name: 'Voice: {name}',
		fehltTitel: 'This device has no voice for this language.',
		fehltText:
			'So the text may sound wrong. On Windows, go to Settings > Time and language and add a language with text-to-speech. On a Mac, choose a voice under System Settings > Accessibility > Spoken content. Or use Microsoft Edge, it already has many voices.',
		keine: 'Your browser cannot read aloud. Just read the transcript.'
	},
	fragen: {
		titel: 'Critical questions.',
		vorspann: 'These questions come up almost every time. Here are short, honest answers.',
		oeffnen: 'Go to the self-check',
		liste: [
			[
				'Isn’t a plugin that does everything automatically enough?',
				'No. These “overlays” do not fix the code. In 2025 the US agency FTC ordered the company accessiBe to pay 1 million dollars because it promised exactly that.'
			],
			[
				'Lighthouse says 100 points. Are we done?',
				'No. Automatic tests only find some of the errors. Only a person can check if an alt text makes sense. Always test with a keyboard and a screen reader.'
			],
			[
				'Is accessibility only for blind people?',
				'No. It helps people with low vision, deaf people, people with tremor or ADHD, older people and everybody who has only one hand free right now.'
			],
			[
				'Isn’t it a lot more work?',
				'Hardly at the start. A real <button> is even less code than a <div> with home-made keyboard logic. It only gets expensive if you rebuild everything later.'
			],
			[
				'Does accessibility make design boring?',
				'No. This page has strong colours, huge type and animations. Everything respects “reduced motion” and works with a keyboard and a screen reader.'
			]
		]
	},
	glossar: {
		titel: 'Glossary.',
		vorspann: 'Hard words, explained simply.',
		begriffe: [
			['WCAG', 'The rules for accessibility on the web, by the W3C. The current version is 2.2.'],
			[
				'Screen reader',
				'A program that reads the page aloud. For example NVDA, JAWS or VoiceOver.'
			],
			['Alt text', 'A short text that describes an image. The screen reader reads it aloud.'],
			['Contrast', 'The difference in brightness between text and background.'],
			['Focus', 'The element that gets the keyboard right now. You see it by its frame.'],
			['ARIA', 'Extra attributes that tell the screen reader more. HTML first, then ARIA.'],
			[
				'Landmark',
				'An area of the page like header, nav, main or footer. You can jump straight to it.'
			],
			[
				'EAA, BFSG, BaFG',
				'The EU law and its versions in Germany and Austria. They apply since 28 June 2025.'
			]
		]
	},
	kontakt: {
		titel: 'Let’s talk.',
		vorspann:
			'Planning a website, a shop or an app? Tell us about it. We show you how it works for everybody.',
		anfragen: 'Start a project',
		punkte: [
			['Free quick check', 'We test one page with a keyboard and a screen reader.'],
			['Clear language', 'No jargon without an explanation.'],
			['Honest answers', 'Even if the answer is “not yet”.']
		],
		demo: 'Note: the form is a preview and does not send anything yet.'
	},
	anfrage: {
		titel: 'Start a project',
		intro: 'Fields marked “required” must be filled in. We show errors right away.',
		pflicht: 'required',
		optional: 'optional',
		schliessen: 'Close the request',
		name: 'Name',
		nameLeer: 'Enter your name.',
		email: 'Email',
		emailHinweis: 'For example name@company.com',
		emailLeer: 'Enter your email address.',
		emailFalsch: 'The email address needs an @ and a dot, for example name@company.com.',
		firma: 'Company or organisation',
		art: 'What is it about?',
		arten: ['Check (audit)', 'Redesign a website', 'New website', 'Training'],
		artLeer: 'Choose what it is about.',
		zeit: 'When should it start?',
		zeiten: ['As soon as possible', 'In 1 to 3 months', 'Later'],
		nachricht: 'Message',
		nachrichtHinweis: 'At least 20 characters.',
		nachrichtLeer: 'Tell us briefly what it is about.',
		nachrichtKurz: 'The message is too short. {n} more characters.',
		zeichen: '{n} of {max} characters left',
		zeichenAnsage: '{n} characters left.',
		zustimmung: 'I agree that Punkto uses my details to answer me.',
		zustimmungLeer: 'Please agree so that we may answer.',
		senden: 'Send request',
		abbrechen: 'Cancel',
		fehlerTitel1: 'Please check 1 entry:',
		fehlerTitel: 'Please check {n} entries:',
		ansageFehler: 'The request has {n} errors. The list is at the top of the form.',
		danke: 'Thank you, {name}!',
		dankeText: 'All details are complete. Note: the form is a preview, nothing was sent.',
		fertig: 'Close'
	},
	fuss: {
		erklaerungTitel: 'Accessibility statement',
		erklaerung:
			'This page aims to meet WCAG 2.2 level AA, in many places also AAA. Tested with keyboard, zoom up to 400%, Windows contrast themes, axe-core and our own report. A test with real screen reader users is still to come. Something does not work?',
		erklaerungLink: 'Write to us',
		projektTitel: 'Project',
		vorher: 'Before version (German)',
		nachher: 'After version (German)',
		quellenTitel: 'Sources',
		marke: 'Studio for an accessible web',
		credits:
			'Design and code: {autor}, {datum}. Built with SvelteKit, Svelte 5 and Tailwind CSS. Fonts: Syne, Plus Jakarta Sans and JetBrains Mono. Reading font: Atkinson Hyperlegible by the Braille Institute.'
	},
	cockpit: {
		taste: 'Accessibility',
		titel: 'Adjust the page',
		untertitel: 'Works right away and is saved on this device.',
		schliessen: 'Close the cockpit',
		ansicht: 'View',
		farbschema: 'Colour scheme',
		schemata: ['System', 'Light', 'Dark'],
		schrift: 'Text size',
		zeilen: 'Line spacing',
		zeilenArten: ['Normal', 'Wide', 'Very wide'],
		kontrast: ['High contrast', 'Black, white and yellow. At least 7 to 1.'],
		abstand: ['More spacing', 'Letters and words further apart.'],
		leseschrift: [
			'Reading font',
			'Atkinson Hyperlegible by the Braille Institute: every character looks different, even I, l and 1.'
		],
		legasthenie: [
			'Dyslexia font',
			'OpenDyslexic: the letters are heavier at the bottom. Some people read more easily with it.'
		],
		bewegungTitel: 'Motion and focus',
		animationen: ['Animations', 'Off: nothing moves any more, not even when scrolling.'],
		fokusmodus: [
			'Focus mode',
			'Fewer distractions: no decoration, only the section in the middle is bright.'
		],
		hervorheben: ['Highlight focus and links', 'Very thick frame, all links underlined.'],
		lesenTitel: 'Reading aids',
		vorlesen: 'Read aloud from here',
		vorlesenInfo:
			'Reads from the part you can see right now. Tip: select some text first, then it only reads that.',
		vorlesenKein: 'Your browser cannot read aloud.',
		stimme: 'Voice and accent',
		stimmeAuto: 'Automatic (best voice)',
		stimmeEspeak: 'eSpeak NG (built into the page)',
		tempo: 'Speaking speed',
		probe: 'Hear a sample',
		probeText: 'Hello! This is how I sound when I read aloud.',
		ansageStimme: 'Voice: {name}.',
		lineal: ['Reading ruler', 'A bright strip follows the mouse, the rest gets darker.'],
		farbeTitel: 'Try colour vision',
		farbeInfo: 'Shows the whole page the way people with colour blindness see it.',
		farbsichten: [
			'Normal',
			'Red blindness',
			'Green blindness',
			'Blue-yellow blindness',
			'No colours'
		],
		pruefenTitel: 'Testing tools',
		visualizer: [
			'Screen reader visualizer',
			'While you press Tab, it shows what a screen reader says and draws your Tab path on the page.'
		],
		alttexte: [
			'Show alt texts',
			'Writes its alt text next to every image. Decorative images and missing texts are marked.'
		],
		befehle: 'Open commands',
		tastaturTitel: 'Keyboard',
		kuerzel: ['Keyboard shortcuts', 'For example B for this cockpit, V to read aloud.'],
		alleKuerzel: 'See all keyboard shortcuts',
		zuruecksetzen: 'Reset everything',
		an: '{name} on.',
		aus: '{name} off.',
		ansageSchema: 'Colour scheme {name}.',
		ansageSchrift: 'Text size {n} percent.',
		ansageZeilen: 'Line spacing {name}.',
		ansageFarbe: 'Colour vision: {name}.',
		ansageReset: 'All settings reset.',
		ansageTempo: 'Speaking speed {n}.',
		profileTitel: 'Quick profiles',
		profileInfo: 'One click turns on several aids at once. Click again to turn them off.',
		profile: [
			{ id: 'sehen', name: 'Seeing', text: 'Text 130%, reading font, high contrast, strong focus' },
			{ id: 'lesen', name: 'Reading', text: 'Dyslexia font, more spacing, reading ruler' },
			{ id: 'ruhe', name: 'Calm', text: 'Focus mode, no animations' },
			{ id: 'tastatur', name: 'Keyboard', text: 'Strong focus, shortcuts, Tab path visible' }
		],
		ansageProfilAn: 'Profile {name} on: {text}.',
		ansageProfilAus: 'Profile {name} off.',
		screenreader: [
			'Start screen reader simulator',
			'Black screen, only keyboard and speech. Key R.'
		]
	},
	kuerzel: {
		strg: 'Ctrl',
		titel: 'Keyboard shortcuts',
		schliessen: 'Close keyboard shortcuts',
		benutzen: ['Use keyboard shortcuts', 'Switch off if you use voice control.'],
		aufSeite: 'On this page',
		feld: 'Not while you are typing in a field.',
		liste: [
			['?', 'Open this overview'],
			['B', 'Adjust accessibility (cockpit)'],
			['V', 'Read aloud from here, again: pause'],
			['L', 'Reading ruler on or off'],
			['F', 'Focus mode on or off'],
			['S', 'Screen reader visualizer on or off'],
			['T', 'Alt texts on or off'],
			['R', 'Screen reader simulator on or off'],
			['Ctrl K', 'Open commands (on a Mac: Cmd K)'],
			['D', 'Light or dark'],
			['K', 'High contrast on or off'],
			['A', 'Animations on or off'],
			['+', 'Larger text'],
			['-', 'Smaller text']
		],
		ueberall: 'Everywhere on the web',
		allgemein: [
			['Tab', 'To the next link or field'],
			['Shift + Tab', 'One step back'],
			['Enter', 'Open a link, press a button'],
			['Space', 'Switches and checkboxes'],
			['Arrow keys', 'Tabs, choices, sliders, seat plan'],
			['Esc', 'Close a menu, a dialog or reading aloud']
		],
		ansage: 'Keyboard shortcuts {an}.',
		an: 'on',
		aus: 'off'
	},
	visualizer: {
		region: 'Screen reader visualizer',
		sagt: 'A screen reader says:',
		rolle: 'Role',
		name: 'Name',
		zustand: 'State',
		ohneName: 'no name',
		keinZustand: 'none',
		schritt: 'Tab step {n}',
		start:
			'Press Tab. This shows what a screen reader reads aloud. The yellow path shows your way.',
		leeren: 'Clear path',
		aus: 'Turn off',
		ebene: 'heading level {n}',
		rollen: {
			link: 'link',
			button: 'button',
			textbox: 'edit text',
			checkbox: 'checkbox',
			radio: 'radio button',
			combobox: 'combo box',
			slider: 'slider',
			switch: 'switch',
			img: 'image',
			navigation: 'navigation',
			main: 'main',
			banner: 'banner',
			contentinfo: 'content information',
			region: 'region',
			form: 'form',
			search: 'search',
			list: 'list',
			listbox: 'list box',
			option: 'option',
			group: 'group',
			dialog: 'dialog',
			tab: 'tab',
			tablist: 'tab list',
			tabpanel: 'tab panel',
			menuitem: 'menu item'
		},
		zustaende: {
			markiert: 'checked',
			nichtMarkiert: 'not checked',
			ausgewaehlt: 'selected',
			nichtAusgewaehlt: 'not selected',
			an: 'on',
			aus: 'off',
			erweitert: 'expanded',
			reduziert: 'collapsed',
			aktuell: 'current',
			abgeblendet: 'unavailable',
			erforderlich: 'required',
			ungueltig: 'invalid entry',
			gedrueckt: 'pressed',
			nichtGedrueckt: 'not pressed'
		}
	},
	alttext: {
		fehlt: 'No alt text!',
		deko: 'Decorative (alt="")',
		label: 'Alt: {text}',
		aria: 'Name: {text}'
	},
	befehle: {
		titel: 'Commands',
		suche: 'Search commands',
		hilfe: 'Typing filters. Arrow keys choose, Enter runs, Escape closes.',
		liste: 'Commands',
		keine: 'No command found. Try another word.',
		anzahl: '{n} commands found.',
		anzahl1: '1 command found.',
		schliessen: 'Close commands',
		gruppen: { gehe: 'Go to', sprache: 'Language', ansicht: 'View', werkzeuge: 'Tools' },
		ziele: [
			['#hauptinhalt', 'Back to top'],
			['#prinzipien', 'Four principles'],
			['#parcours', 'Challenge'],
			['#manifest', 'Manifesto'],
			['#spielwiese', 'Playground'],
			['#hoeren', 'Listening example'],
			['#fragen', 'Critical questions'],
			['#glossar', 'Glossary']
		],
		sprache: 'Switch language: {name}',
		anfrage: 'Start a project',
		pruefen: 'Test this page automatically',
		profil: 'Quick profile: {name}'
	},
	vorlesen: {
		region: 'Read aloud',
		zurueck: 'Previous paragraph',
		pause: 'Pause',
		weiter: 'Continue reading',
		vor: 'Next paragraph',
		tempo: 'Speed',
		stopp: 'Stop reading',
		gestartet: 'Reading aloud started.',
		markiert: 'Reading the selected text.',
		beendet: 'Reading aloud stopped.',
		gehtNicht: 'Reading aloud does not work right now. Check if your device has text-to-speech.',
		keinBrowser: 'Your browser cannot read aloud.',
		einstellungen: 'Voice and speed',
		akzent: 'Voice and accent',
		andere: 'No region',
		langsam: 'slow',
		schnell: 'fast',
		status: 'Voice: {stimme}. Speed: {tempo}.',
		regionen: {
			DE: 'Germany',
			AT: 'Austria',
			CH: 'Switzerland',
			LI: 'Liechtenstein',
			GB: 'United Kingdom',
			US: 'United States',
			AU: 'Australia',
			CA: 'Canada',
			IE: 'Ireland',
			IN: 'India',
			NZ: 'New Zealand',
			ZA: 'South Africa',
			SG: 'Singapore',
			FR: 'France',
			BE: 'Belgium',
			LU: 'Luxembourg',
			AL: 'Albania',
			XK: 'Kosovo',
			MK: 'North Macedonia'
		}
	},
	parcours: {
		titel: 'Can you do it?',
		vorspann:
			'Six small tasks, the kind people meet on the web every day. First with the barriers many websites still have. Then you switch on the light: accessibility. We measure the time.',
		tablist: 'Tasks',
		aufgaben: [
			{
				id: 'kontrast',
				name: 'Faint code',
				adresse: 'shop.beispiel.al/gutschein',
				auftrag: 'Type in the voucher code and redeem it.',
				einsicht:
					'Faint, thin text looks elegant. In sunlight, on an old phone or with weak eyes it is simply gone.'
			},
			{
				id: 'lesen',
				name: 'Wall of text',
				adresse: 'shop.beispiel.al/agb',
				auftrag: 'Find out: how many days do you have to return a product?',
				einsicht:
					'A wall of text costs energy. Short sentences and a clear structure help everyone. Especially people with dyslexia or reading in a foreign language.'
			},
			{
				id: 'navigation',
				name: 'Hidden menu',
				adresse: 'shop.beispiel.al',
				auftrag: 'Open the “Contact” page.',
				einsicht:
					'A menu that only works with a mouse locks out everyone who browses with a keyboard, a switch or their voice.'
			},
			{
				id: 'formular',
				name: 'Puzzle form',
				adresse: 'shop.beispiel.al/konto',
				auftrag: 'Create a password the site accepts.',
				einsicht: 'Hiding the rules makes people guess. Clear hints give them back control.'
			},
			{
				id: 'zoom',
				name: 'Zoom 400%',
				adresse: 'tickets.beispiel.al/concert',
				auftrag: 'The page is zoomed in a lot, like at 400%. Put a ticket in the cart.',
				einsicht:
					'Many people zoom pages to 200 or 400%. A rigid page makes them search sideways. A flexible page simply rearranges itself into one column.'
			},
			{
				id: 'zeit',
				name: 'Time limit',
				adresse: 'clinic.beispiel.al/booking',
				auftrag: 'Book an appointment at the doctor’s office.',
				einsicht:
					'A time limit puts pressure on everyone who types more slowly, uses assistive technology or needs a moment to think. More time costs the page nothing.'
			}
		],
		status0: 'not started',
		status1: 'done once',
		status2: 'finished',
		fenster: 'Task window: {aufgabe}',
		zeit: 'Time',
		dauerKurz: '{s} seconds',
		dauerLang: '{m} minutes {s} seconds',
		dauerLang1: '1 minute {s} seconds',
		starten: 'Start task',
		startenLicht: 'Start task with the light on',
		nochmal: 'Try again',
		mitLicht: 'Now with the light on',
		aufgeben: 'Give up',
		geschafft: 'Done in {zeit}.',
		aufgegebenText: 'You gave up. That is okay.',
		keineFehler: 'No failed attempts',
		fehler1: '1 failed attempt',
		fehler: '{n} failed attempts',
		ansageStart: 'The clock is running. {auftrag}',
		ansageFertig: 'Done in {zeit}.',
		ansageAufgegeben:
			'You gave up. That is okay. This is exactly where many people give up, every day.',
		ansageLichtAn: 'Light on: accessibility is switched on.',
		ansageLichtAus: 'Light off: the barriers are back.',
		licht: 'Light on: accessibility',
		lichtInfo: 'The same task, without barriers. The clock starts again.',
		vergleichTitel: 'Your comparison',
		mitBarrieren: 'With barriers',
		barrierefrei: 'Accessible',
		offen: 'not done yet',
		aufgegeben: 'gave up',
		vergleich: 'With the light on you were {x} times as fast.',
		vergleichAufgegeben: 'With barriers it did not work. With the light on: {zeit}.',
		vergleichGleich: 'Both times about as fast. Look at the failed attempts and at how it felt.',
		gesamtTitel: 'Your result.',
		gesamt: 'With barriers you needed {a}. With the light on only {b}.',
		gesamtAufgegeben: 'In {n} tasks it did not work at all with barriers.',
		gesamtAufgegeben1: 'In 1 task it did not work at all with barriers.',
		gesamtText:
			'For you this was a test. For many people it is like this every day. Accessibility takes away the stress and gives back the freedom to do things yourself.',
		szenen: {
			kontrast: {
				text: 'Your voucher code:',
				srCode: 'The code is: {code}',
				label: 'Voucher code',
				platzhalter: 'Code',
				einloesen: 'Redeem',
				vageFehler: 'Invalid.',
				fehler: 'The code is not right yet. Check the characters at position {stellen}.',
				ok: 'Code redeemed: 10% off.'
			},
			lesen: {
				titel: 'Returns',
				saetze: [
					['You have ', '14 days', ' to return a product.'],
					['The time starts when the parcel arrives.'],
					['Shipping it back is free.']
				],
				weitereTitel: 'Other deadlines',
				weitere: [
					'Delivery: usually within 7 days',
					'Ordering spare parts: up to 30 days after purchase'
				],
				wand: 'GENERAL TERMS AND CONDITIONS § 7 (3)(b) in conjunction with § 4: Unless otherwise agreed, delivery of the ordered goods shall regularly take place within seven (7) working days of the conclusion of the contract, whereby delays shall not give rise to any claim; any right of withdrawal or return must be exercised by the consumer in text form within a period of fourteen (14) calendar days from the date of receipt of the goods, whereas spare parts and accessories may be requested by way of reorder up to thirty (30) days after the original date of purchase, stating the invoice number, while stocks last and provided that no other grounds for exclusion pursuant to clause 12 apply.',
				frage: 'How many days do you have to return a product?',
				optionen: ['7 days', '14 days', '30 days'],
				falsch: 'That is not right. Read it again carefully.',
				vageFalsch: 'Wrong.',
				ok: 'Correct: 14 days.'
			},
			navigation: {
				logo: 'Lumi Shop',
				menue: 'Menu of the example shop',
				links: ['Shop', 'About us', 'Help', 'Contact'],
				mehr: 'More',
				seiten: {
					start: 'Welcome to the shop.',
					shop: 'Shop: tickets and vouchers.',
					ueber: 'About us: a small shop in Tirana.',
					hilfe: 'Help: questions and answers.',
					kontakt: 'Contact: hello@beispiel.al. Found it!'
				},
				tastaturHinweis:
					'You cannot get any further with the keyboard? That is exactly the barrier. Then “Give up” is the right choice.'
			},
			formular: {
				label: 'Password',
				platzhalter: 'Password',
				weiter: 'Create account',
				vageFehler: 'Error 0x3F: invalid input.',
				regelHinweis:
					'Note: observe password policy pursuant to clause 4.2 (min. 10 chars, digit, capital letter, no spaces).',
				regelnTitel: 'Your password needs:',
				regeln: ['at least 10 characters', 'a number', 'a capital letter', 'no spaces'],
				fehlt: 'Still missing: {liste}.',
				erfuellt: 'done',
				offen: 'still missing',
				zeigen: 'Show password',
				verbergen: 'Hide password',
				ok: 'Account created. Welcome!'
			},
			zoom: {
				zoom: 'Zoom 400%',
				bereich: 'Ticket shop, zoomed in',
				logo: 'Lumi Tickets',
				werbung: 'Today only: 20% off everything!',
				titel: 'Concert in the Amphitheatre',
				text: 'An evening of music under the open sky. Doors open at 7 pm. Free seating.',
				preis: '2,500 Lek',
				anzahl: 'Quantity',
				kaufen: 'Add to cart',
				ok1: 'In your cart: 1 ticket.',
				ok: 'In your cart: {n} tickets.'
			},
			zeit: {
				praxis: 'Park Clinic',
				keinLimit: 'No time limit',
				sitzung: 'Session: {zeit}',
				abgelaufen: 'Session expired. Please start again.',
				name: 'Name',
				email: 'Email',
				email2: 'Repeat email',
				termin: 'Appointment',
				termine: ['Monday, 10:00 am', 'Tuesday, 2:30 pm', 'Wednesday, 9:00 am'],
				buchen: 'Book appointment',
				vageFehler: 'Invalid input.',
				felder: ['name', 'email with @', 'appointment'],
				fehlt: 'Please still fill in: {liste}.',
				ok: 'Booked: {termin}. See you soon!'
			}
		}
	},
	manifest: {
		titel: 'Why we do this.',
		saetze: [
			'Accessibility is not an extra.',
			'It is the moment when nobody has to ask anymore.',
			'A man buys his own train ticket at midnight.',
			'A woman books her own doctor’s appointment.',
			'A student sends off his own job application with a screen reader.',
			'Not because someone helps.',
			'But because the site is built right.',
			'That is freedom.',
			'And it starts in the code.'
		],
		gold: ['own', 'freedom', 'code'],
		unterschrift: 'Punkto, studio for an accessible web'
	},
	spielwiese: {
		titel: 'Break it.',
		vorspann:
			'Four building blocks you find on almost every website. Turn single rules off and see right away what a screen reader still knows. Try everything with the mouse and with the Tab key.',
		tablist: 'Building blocks',
		tabs: [
			['knopf', 'Button'],
			['formular', 'Form'],
			['dialog', 'Dialog'],
			['akkordeon', 'Accordion']
		],
		regelnTitel: 'Rules',
		regelnInfo: 'Every rule comes from WCAG. Turn one off and test the block again.',
		stand: '{n} of {m} rules on',
		alleAn: 'All rules on',
		alleAus: 'All rules off',
		ansageAlleAn: 'All rules on. The block is accessible.',
		ansageAlleAus: 'All rules off. The block now has {n} errors.',
		heil: 'Accessible',
		kaputt: '{n} errors built in',
		kaputt1: '1 error built in',
		sieht: 'What a screen reader gets',
		sagt: 'A screen reader says: “{text}”',
		sagtNichts: 'A screen reader says nothing here.',
		anhoeren: 'Listen',
		rolle: 'Role',
		name: 'Name',
		zustand: 'State',
		beschreibung: 'Description',
		tastatur: 'Keyboard',
		keineRolle: 'none',
		keinName: 'no name',
		keinZustand: 'none',
		keineBeschreibung: 'none',
		erreichbar: 'reachable with Tab',
		nichtErreichbar: 'not reachable with Tab',
		quellen: {
			'aria-labelledby': 'from aria-labelledby',
			'aria-label': 'from aria-label',
			value: 'from value',
			label: 'from the <label>',
			alt: 'from alt',
			legend: 'from the <legend>',
			inhalt: 'from the text inside',
			title: 'from title (weak)',
			placeholder: 'only from the placeholder (weak)'
		},
		code: 'Show HTML code',
		codeInfo: 'Read live from the page. It changes with every switch.',
		knopf: {
			kopf: 'Icon button',
			hinweis: 'Click the heart. Or go there with Tab and press Space.',
			name: 'Save',
			gemerkt: 'Saved',
			nichtGemerkt: 'Not saved',
			regeln: [
				{
					id: 'element',
					name: 'Real <button>',
					text: 'Otherwise you cannot reach it with Tab. Enter and Space do nothing either.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'name',
					name: 'Name for screen readers',
					text: 'A heart without text is just called “button”. aria-label gives it the name “Save”.',
					wcag: '4.1.2'
				},
				{
					id: 'zustand',
					name: 'Announce the state',
					text: 'aria-pressed says “pressed” or “not pressed”. A screen reader cannot see the colour.',
					wcag: '4.1.2'
				},
				{
					id: 'fokus',
					name: 'Visible focus',
					text: 'A ring shows where the keyboard is right now.',
					wcag: '2.4.7'
				},
				{
					id: 'groesse',
					name: 'Big enough',
					text: 'At least 24 by 24 pixels. Good for shaky hands and small screens.',
					wcag: '2.5.8'
				}
			]
		},
		formular: {
			kopf: 'Form with error message',
			hinweis: 'Send the form empty or type an address without @.',
			titel: 'Newsletter',
			label: 'Email address',
			platzhalter: 'Email',
			knopf: 'Sign up',
			fehlerLeer: 'Please enter your email address.',
			fehlerAt: 'The @ is missing. For example: name@mail.al',
			fehlerFormat: 'This is not a valid email address. For example: name@mail.al',
			danke: 'Thank you! This was only a test. We send nothing.',
			regeln: [
				{
					id: 'label',
					name: 'Visible label',
					text: 'A placeholder disappears when you type. A label stays.',
					wcag: '1.3.1, 3.3.2'
				},
				{
					id: 'text',
					name: 'Error as text',
					text: 'A red border alone is not enough. Not everyone sees red.',
					wcag: '1.4.1, 3.3.1'
				},
				{
					id: 'verknuepft',
					name: 'Error linked to the field',
					text: 'aria-invalid and aria-describedby: the screen reader reads the error right at the field.',
					wcag: '1.3.1, 3.3.1'
				},
				{
					id: 'ansage',
					name: 'Focus moves to the error',
					text: 'After sending, focus jumps into the field. Otherwise nobody notices the error.',
					wcag: '3.3.1, 4.1.3'
				},
				{
					id: 'autocomplete',
					name: 'Autocomplete',
					text: 'autocomplete="email": the browser can fill in the address.',
					wcag: '1.3.5'
				}
			]
		},
		dialog: {
			kopf: 'Confirmation dialog',
			hinweis: 'Open the dialog with Enter. Then press Tab, Shift + Tab and Escape.',
			oeffnen: 'Unsubscribe from newsletter',
			titel: 'Unsubscribe from the newsletter?',
			text: 'You will not get any more emails from us.',
			abbrechen: 'Cancel',
			bestaetigen: 'Yes, unsubscribe',
			erledigt: 'Unsubscribed. This was only a test.',
			abgebrochen: 'Nothing happened. You are still subscribed.',
			fokusWeg: 'Focus is lost. Screen readers now often jump to the top of the page.',
			regeln: [
				{
					id: 'rolle',
					name: 'Role and title',
					text: 'role="dialog", aria-modal and a title. So everyone knows a window is open.',
					wcag: '1.3.1, 4.1.2'
				},
				{
					id: 'hinein',
					name: 'Focus moves in',
					text: 'Otherwise focus stays behind the window.',
					wcag: '2.4.3'
				},
				{
					id: 'falle',
					name: 'Focus stays inside',
					text: 'Tab goes round in a circle inside the window, not to the page behind it.',
					wcag: '2.4.3'
				},
				{
					id: 'escape',
					name: 'Escape closes',
					text: 'The quick way out, no mouse needed.',
					wcag: '2.1.1'
				},
				{
					id: 'zurueck',
					name: 'Focus returns',
					text: 'After closing, you continue where you were.',
					wcag: '2.4.3'
				}
			]
		},
		akkordeon: {
			kopf: 'Accordion with three questions',
			hinweis: 'Open the questions with a click, Enter or Space.',
			titel: 'Frequent questions',
			pfeil: 'Arrow down',
			eintraege: [
				['How long does a check take?', 'Usually one week. Then you get a report with all errors.'],
				['What does it cost?', 'It depends on the size of the site. Just ask us.'],
				[
					'Does my site have to be accessible?',
					'In the EU, yes for many shops and online services, since June 2025.'
				]
			],
			regeln: [
				{
					id: 'taste',
					name: 'Real button',
					text: 'The header is a button. So it works with Tab, Enter and Space.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'zustand',
					name: 'Announce the state',
					text: 'aria-expanded says “expanded” or “collapsed”.',
					wcag: '4.1.2'
				},
				{
					id: 'ueberschrift',
					name: 'Inside a heading',
					text: 'Screen readers jump from heading to heading with the H key.',
					wcag: '1.3.1, 2.4.6'
				},
				{
					id: 'symbol',
					name: 'Arrow hidden',
					text: 'aria-hidden on the arrow. Otherwise the screen reader also reads “arrow down”.',
					wcag: '1.1.1'
				},
				{
					id: 'fokus',
					name: 'Visible focus',
					text: 'A ring shows where the keyboard is right now.',
					wcag: '2.4.7'
				}
			]
		}
	},
	screenreader: {
		name: 'Screen reader simulator',
		start: 'Start screen reader simulator',
		beenden: 'End simulator',
		vorhang: 'Black screen',
		vorhangText:
			'The screen is off. This is how many blind people use the web: only with keyboard and speech.',
		intro:
			'Screen reader simulator on. The screen is black. Press Tab, H for headings or Down Arrow to read. Escape ends it.',
		ende: 'Screen reader simulator off.',
		tastenTitel: 'Keys in the simulator',
		tasten: [
			['Tab', 'next element'],
			['H', 'heading'],
			['D', 'landmark'],
			['K', 'link'],
			['↓ ↑', 'read'],
			['Shift', 'backwards'],
			['Ctrl', 'quiet'],
			['Esc', 'end']
		],
		keineUeberschrift: 'No more headings.',
		keinBereich: 'No more landmarks.',
		keinLink: 'No more links.',
		seitenEnde: 'End of page.',
		seitenAnfang: 'Top of page.',
		keineStimme:
			'Your device has no speech output. Here you can read what a screen reader would say.',
		erleben: {
			titel: 'And with no screen at all?',
			text: 'The simulator turns the screen black and reads out what a screen reader says. You find your way with only keyboard and ears. Press Escape to come back at any time.',
			mobil: 'Works best with a real keyboard.'
		}
	},
	schalter: { an: 'on', aus: 'off' },
	infotipp: { frage: 'What does {begriff} mean?' }
};
