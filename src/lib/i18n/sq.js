// Të gjitha tekstet e faqes kryesore në shqip. E njëjta strukturë si de.js.

export default {
	meta: {
		titel: 'Punkto | Studio për një ueb të aksesueshëm',
		beschreibung:
			'Punkto është një studio për një ueb të aksesueshëm. Provo si e përjetojnë uebin njerëzit me aftësi të kufizuara, kontrollo kontrastin dhe shiko si një faqe kalon nga 19 në 100 pikë.',
		locale: 'sq-AL',
		prozent: '%',
		zuEins: 'me 1',
		// Monate selbst, weil nicht jeder Browser alle Sprachen kennt (Chrome hat kein Albanisch)
		monate: [
			'janar',
			'shkurt',
			'mars',
			'prill',
			'maj',
			'qershor',
			'korrik',
			'gusht',
			'shtator',
			'tetor',
			'nëntor',
			'dhjetor'
		],
		datum: '{t} {m} {j}'
	},
	sprunglinks: {
		label: 'Lidhje kalimi',
		inhalt: 'Kalo te përmbajtja kryesore',
		navigation: 'Kalo te navigimi',
		kontakt: 'Kalo te kontakti'
	},
	kopf: {
		startseite: 'Punkto, faqja kryesore',
		menue: 'Menuja',
		hauptmenue: 'Menuja kryesore',
		sprache: 'Gjuha',
		links: [
			['#reparatur', 'Riparimi'],
			['#erleben', 'Përjeto'],
			['#kontrast', 'Kontrasti'],
			['#check', 'Kontrolli'],
			['#studio', 'Studio'],
			['#labor', 'Laboratori'],
			['#kontakt', 'Kontakti']
		]
	},
	held: {
		kicker: 'Punkto, studio për një ueb pa barriera',
		zeilen: [['Uebi'], ['është', 'për'], ['të', 'gjithë.']],
		braille: 'uebi është për të gjithë.',
		brailleHinweis: 'Sipër: e njëjta fjali në alfabetin Braille.',
		textVor:
			'Të aksesueshëm do të thotë: çdo njeri mund ta përdorë një faqe interneti. Me maus ose me tastierë, me syze ose me një',
		textNach: '.',
		screenreader: 'lexues ekrani',
		screenreaderInfo:
			'Një program që ua lexon faqen me zë njerëzve të verbër. Për çdo element thotë emrin, rolin dhe gjendjen.',
		cta1: 'Shiko riparimin',
		cta2: 'Nis një projekt',
		nochmal: 'Shfaq sërish turin me Tab',
		hinweis: 'Tani ti: shtyp tastin Tab.'
	},
	reparatur: {
		titel: 'Një faqe shërohet.',
		vorspann:
			'Kjo faqe biletash ka 6 gabime tipike dhe vetëm {n} nga 100 pikë. Vazhdo poshtë ose përdor butonat nën dritare. Në çdo hap rregullojmë një gabim.',
		punkte: '{n} nga 100 pikë.',
		urteile: [
			'Faqja është e prishur.',
			'Faqja është më mirë.',
			'Faqja është pothuajse mirë.',
			'Faqja është e aksesueshme.'
		],
		start: 'Fillimi: e prishur',
		schritt: 'Hapi {n} nga 6',
		zurueck: 'Mbrapa',
		weiter: 'Tjetri',
		ansageStart: 'Faqe e prishur, {n} nga 100 pikë.',
		ansageSchritt: 'Hapi {n}: {titel}. {punkte} nga 100 pikë.',
		vorher: 'Më parë',
		nachher: 'Më pas',
		danach: 'Pas këtij hapi: {n} nga 100 pikë.',
		schrittSr: 'Hapi {n}:',
		repariert: 'WCAG {wcag}: {titel} u rregullua',
		mock: {
			adresse: 'kino-lumi.al/tickets',
			film: 'Treni i natës për në Durrës',
			zeit: 'Sot, ora 20:15, Salla 1',
			name: 'Emri yt',
			namePlatz: 'Emri',
			nameWert: 'Suisa',
			email: 'E-mail',
			emailWert: 'suisa.mail.al',
			fehler: 'Mungon @. Për shembull: emri@mail.al',
			knopf: 'Rezervo tani',
			altSchlecht: '„IMG_2041.jpg“',
			altGut: '„Një tren kalon natën nëpër një fushë.“'
		},
		schritte: [
			{
				titel: 'Kontrasti',
				wcag: '1.4.3',
				punkte: 34,
				vorher: 'Tekst gri i çelët mbi të bardhë. Kontrasti është vetëm 1,9 me 1.',
				nachher: 'Tani teksti është i errët: 19 me 1. Duhet të paktën 4,5 me 1.'
			},
			{
				titel: 'Madhësia dhe zmadhimi',
				wcag: '1.4.4, 1.4.10',
				punkte: 48,
				vorher: 'Teksti është vetëm 11 piksel dhe i fiksuar.',
				nachher: 'Teksti është në rem. Rritet me zmadhimin dhe kalon bukur në rresht të ri.'
			},
			{
				titel: 'Teksti alternativ',
				wcag: '1.1.1',
				punkte: 62,
				vorher: 'Për posterin, lexuesi i ekranit thotë vetëm „IMG_2041.jpg“.',
				nachher: 'Tani thotë çfarë shihet: një tren që kalon natën nëpër një fushë.'
			},
			{
				titel: 'Etiketat',
				wcag: '1.3.1, 3.3.2',
				punkte: 75,
				vorher: 'Fusha ka vetëm një tekst shembull gri. Kur shkruan, ai zhduket.',
				nachher: 'Një etiketë e vërtetë qëndron mbi çdo fushë dhe nuk zhduket.'
			},
			{
				titel: 'Tastiera dhe fokusi',
				wcag: '2.1.1, 2.4.7',
				punkte: 88,
				vorher: 'Butoni është një div. Me tastin Tab nuk arrin dot tek ai.',
				nachher: 'Një buton i vërtetë. Rrethi i verdhë tregon ku je.'
			},
			{
				titel: 'Mesazhi i gabimit',
				wcag: '1.4.1, 3.3.1',
				punkte: 100,
				vorher: 'Vetëm një kornizë e kuqe tregon gabimin. Kush e sheh keq të kuqen, nuk e vë re.',
				nachher: 'Një simbol dhe një fjali thonë çfarë nuk shkon dhe si rregullohet.'
			}
		]
	},
	warum: {
		titel: 'Pse ka rëndësi.',
		vorspann:
			'Aksesueshmëria nuk është një shtesë për pak njerëz. Ajo prek shumë njerëz, pothuajse çdo faqe interneti dhe që nga viti 2025 edhe ligjin.',
		wer: {
			titel: 'Për kë?',
			text: 'e njerëzve jetojnë me një aftësi të kufizuar. Këta janë rreth 1,3 miliardë njerëz, pra 1 në 6.',
			quelle: 'Burimi: OBSH, 2023',
			faelle: [
				['E përhershme:', 'i verbër, i shurdhër, me një krah'],
				['E përkohshme:', 'krahu në allçi, pas një operacioni'],
				['Sipas situatës:', 'foshnja në krah, dielli mbi celular']
			]
		},
		web: {
			titel: 'Uebi sot',
			text: 'e 1 milion faqeve kryesore më të mëdha kanë gabime që mund të gjenden.',
			quelle: 'Burimi: WebAIM Million, 2026'
		},
		gesetz: {
			titel: 'Ligji',
			text: 'Që nga kjo ditë, dyqanet online, biletat elektronike dhe bankat online në BE duhet të jenë të aksesueshme (Akti Evropian i Aksesueshmërisë). Në Gjermani ligji quhet BFSG, në Austri BaFG.'
		},
		fehler: {
			titel: '6 gabimet më të shpeshta',
			namen: [
				'Kontrast i ulët',
				'Imazhe pa tekst alternativ',
				'Fusha pa etiketë',
				'Lidhje bosh',
				'Butona bosh',
				'Gjuha nuk është caktuar'
			],
			beschriftung:
				'Pjesa e faqeve kryesore me këtë gabim. 96% e të gjitha gabimeve të gjetura janë të këtyre 6 llojeve.',
			tabelle: 'Shfaq si tabelë',
			tabellenTitel: '6 gabimet më të shpeshta në faqet kryesore, WebAIM 2026',
			spalteFehler: 'Gabimi',
			spalteSeiten: 'Faqet kryesore',
			hoeren: 'Dëgjo grafikun',
			hoerenStopp: 'Ndalo dëgjimin',
			erkunden: 'Dëgjo shtyllat një nga një',
			wert: '{i} nga {m}: {name}, {wert}',
			hoerenInfo:
				'Një tingull i lartë do të thotë: shumë faqe kryesore. Kështu e dëgjon formën e grafikut, edhe pa e parë. Kjo quhet sonifikim.'
		},
		zitat: {
			titel: 'Ideja e uebit',
			uebersetzung:
				'Në shqip: Forca e uebit është se është për të gjithë. Qasja për të gjithë, pavarësisht nga aftësia e kufizuar, është pjesë thelbësore e tij.',
			quelle: 'Tim Berners-Lee, shpikësi i World Wide Web'
		}
	},
	erleben: {
		titel: 'Provoje vetë.',
		vorspann:
			'Zgjidh një kufizim dhe përdor faqen e vogël të biletave. Pastaj ndiz Accessibility Shield dhe shiko çfarë ndryshon.',
		legende: 'Zgjidh një kufizim',
		loesung: 'Suisa Shehi Accessibility Shield',
		schildKurz: 'Shield aktiv',
		loesungInfo: 'Kufizimi mbetet. Vetëm faqja bëhet më e mirë.',
		ansageArt: 'Simulimi: {name}.',
		ansageLoesung: 'Accessibility Shield {an}.',
		an: 'u ndez',
		aus: 'u fik',
		wasIst: 'Çfarë ndodh?',
		wasHilft: 'Çfarë ndihmon?',
		vereinfacht: 'Simulim i thjeshtuar. Secili e përjeton ndryshe.',
		bewegungAus:
			'Lëvizja është e fikur. Prandaj këtu asgjë nuk dridhet dhe nuk kërcen, vetëm përshkruhet.',
		buehne: 'Faqe shembull',
		tunnelHinweis: 'Lëviz mausin mbi faqe ose kalo me Tab nëpër elemente.',
		arten: [
			{
				id: 'sehen',
				name: 'Shikim i dobët',
				kurz: 'Gjithçka është e turbullt',
				info: 'Shumë njerëz shohin turbullt, edhe me syze. Teksti i vogël gri bëhet i palexueshëm.',
				hilft: 'Tekst më i madh dhe kontrast i fortë. Zmadhim deri në 400% pa lëvizje anash.',
				wcag: 'WCAG 1.4.3, 1.4.4'
			},
			{
				id: 'protan',
				name: 'Protanopi (e kuqja)',
				kurz: 'E kuqja duket e errët si e gjelbër',
				info: 'Rreth një në njëqind burra e shohin shumë pak të kuqen. Paralajmërimet e kuqe duken të errëta, pothuajse të gjelbra ose kafe.',
				hilft: 'Ngjyrë plus fjalë plus simbol. Asnjëherë paralajmërime vetëm me të kuqe.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'farbe',
				name: 'Deuteranopi (e gjelbra)',
				kurz: 'E kuqja dhe e gjelbra duken njësoj',
				info: 'Rreth një në dymbëdhjetë burra e dallojnë keq të kuqen nga e gjelbra. Vetëm ngjyrat e semaforit nuk i thonë asgjë.',
				hilft: 'Ngjyrë plus fjalë plus simbol. Gjendja kuptohet edhe pa ngjyrë.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'blaugelb',
				name: 'Tritanopi (blu-e verdhë)',
				kurz: 'Bluja dhe e gjelbra duken njësoj',
				info: 'Ky lloj është i rrallë. Bluja dhe e gjelbra dallohen me vështirësi, portokallia dhe e kuqja duken të ngjashme.',
				hilft: 'Ngjyrë plus fjalë plus simbol. Kurrë vetëm ngjyra.',
				wcag: 'WCAG 1.4.1, 1.4.11'
			},
			{
				id: 'tunnel',
				name: 'Shikim tunel (glaukomë)',
				kurz: 'Duket vetëm mesi',
				info: 'Me glaukomë sheh vetëm një rreth të vogël. Ajo që është në anë nuk vihet re.',
				hilft:
					'Gjithçka e rëndësishme qëndron bashkë, në një rend të qartë. Asgjë e rëndësishme nuk rri në anë.',
				wcag: 'WCAG 1.3.2, 2.4.3'
			},
			{
				id: 'makula',
				name: 'Degjenerim makular',
				kurz: 'Mungon mesi',
				info: 'Kjo sëmundje shpeshtohet me moshën. Pikërisht aty ku shikon ka një njollë të errët e të turbullt. Leximi bëhet shumë i vështirë.',
				hilft:
					'Tekst i madh, kontrast i fortë, zmadhim pa lëvizje anash. Leximi me zë dhe një rend i qartë ndihmojnë shumë.',
				wcag: 'WCAG 1.4.4, 1.4.10'
			},
			{
				id: 'legasthenie',
				name: 'Disleksia',
				kurz: 'Shkronjat kërcejnë',
				info: 'Njerëzit me disleksi lexojnë më ngadalë. Rreshtat e ngushtë dhe fjalët e gjata e bëjnë më të vështirë.',
				hilft: 'Fjali të shkurtra, më shumë hapësirë, tekst majtas, shkronja që dallohen lehtë.',
				wcag: 'WCAG 1.4.8, 1.4.12'
			},
			{
				id: 'zittern',
				name: 'Dridhje',
				kurz: 'Dora dridhet',
				info: 'Me Parkinson ose pas një iktusi, objektet e vogla goditen me vështirësi.',
				hilft:
					'Objektiva të mëdha me hapësirë mes tyre, të paktën 24 piksel. Dhe gjithçka funksionon me tastierë.',
				wcag: 'WCAG 2.5.8, 2.1.1'
			}
		],
		demo: {
			titel: 'Treni i natës për në Durrës',
			text: 'Një tren udhëton nëpër natë. Dy të panjohur flasin për jetën e tyre deri në mëngjes.',
			heute: 'Sot',
			zeiten: [
				['17:30', 'frei'],
				['20:15', 'voll'],
				['22:00', 'aus']
			],
			status: { frei: 'ka vende', voll: 'pothuajse plot', aus: 'shitur' },
			legende: 'E gjelbër do të thotë ka vende, portokalli pothuajse plot, e kuqe shitur.',
			email: 'E-mail',
			buchen: 'Rezervo',
			abbrechen: 'Anulo',
			aufgabe: 'Detyra: kliko 3 herë mbi „Rezervo“.',
			treffer: 'Goditje',
			daneben: 'Jashtë',
			geschafft: 'Bravo! 3 goditje.',
			tastatur: 'Me tastierë godet gjithmonë: Tab, pastaj Enter.',
			nochmal: 'Përsëri',
			textSchwer:
				'Në këtë përshtatje letrare jashtëzakonisht atmosferike, dy udhëtarë krejtësisht të panjohur për njëri-tjetrin takohen gjatë një udhëtimi nate me hekurudhë dhe i rrëfejnë njëri-tjetrit historitë e jetës së tyre deri në agim.',
			gebucht: 'U rezervua! Ky është një shembull, jo biletë e vërtetë.',
			abgebrochen: 'Nuk u rezervua asgjë.'
		}
	},
	kontrast: {
		titel: 'Kontrolli i kontrastit.',
		vorspann:
			'Kontrollo ngjyrat e tua. Kontrolluesi llogarit si WCAG dhe të thotë menjëherë nëse teksti lexohet lehtë.',
		textfarbe: 'Ngjyra e tekstit',
		hintergrund: 'Sfondi',
		hexHinweis: 'Kodi hex, për shembull #F2C14E',
		waehler: 'Zgjidh ngjyrën',
		tauschen: 'Ndërro ngjyrat',
		beispiele: 'Shembuj',
		presets: [
			['Gri mbi të bardhë', '#9A9AA8', '#FFFFFF'],
			['E verdhë mbi blu', '#FFE500', '#2323E6'],
			['E bardhë mbi portokalli', '#FFFFFF', '#F28C28'],
			['Bojë mbi letër', '#0C0A09', '#FAFAF9']
		],
		ergebnis: 'Rezultati',
		stufen: [
			['aa', 'AA, tekst normal', 4.5],
			['aaGross', 'AA, tekst i madh', 3],
			['aaa', 'AAA, tekst normal', 7],
			['aaaGross', 'AAA, tekst i madh', 4.5],
			['ui', 'Elementet e kontrollit dhe grafikat', 3]
		],
		bestanden: 'kalon',
		nicht: 'nuk kalon',
		vorschau: 'Parapamja',
		normal: 'Kështu duket teksti normal. Duhet të lexohet lehtë.',
		gross: 'Tekst i madh, 24 piksel',
		taste: 'Buton',
		vorschlagTitel: 'Propozim',
		vorschlag: 'Kjo ngjyrë teksti kalon {stufe}: {farbe}, {wert} me 1.',
		uebernehmen: 'Përdore',
		allesGut: 'Gjithçka kalon. Këto ngjyra mund t’i përdorësh kudo.',
		ungueltig: 'Shkruaj një kod hex me 6 shenja, për shembull #1A2B3C.',
		ansage: 'Kontrasti {wert} me 1. {aa}, {aaa}.',
		aaBestanden: 'AA kalon',
		aaNicht: 'AA nuk kalon',
		aaaBestanden: 'AAA kalon',
		aaaNicht: 'AAA nuk kalon',
		uebernommen: 'Propozimi u përdor.'
	},
	prinzipien: {
		titel: 'Katër parime.',
		vorspann:
			'WCAG janë rregullat e aksesueshmërisë në ueb. Ato mbështeten në katër shtylla. Këshillë: këto skeda funksionojnë edhe me tastet me shigjeta.',
		tablist: 'Parimet e WCAG',
		tabs: [
			['wahrnehmbar', 'P', 'I perceptueshëm'],
			['bedienbar', 'O', 'I operueshëm'],
			['verstaendlich', 'K', 'I kuptueshëm'],
			['robust', 'R', 'I qëndrueshëm']
		],
		wahrnehmbar: {
			titel: 'Të gjithë mund ta shohin ose ta dëgjojnë përmbajtjen',
			text: 'Imazhet duan tekst alternativ, videot duan titra. Teksti do kontrast të mjaftueshëm: të paktën 4,5 me 1, për nivelin AAA madje 7 me 1.',
			link: 'Te kontrolli i kontrastit'
		},
		bedienbar: {
			titel: 'Gjithçka funksionon pa maus',
			text: 'Shumë njerëz përdorin vetëm tastierën. Çdo faqe interneti duhet t’i kuptojë këto taste:',
			tasten: [
				[['Tab'], 'te elementi tjetër'],
				[['Shift', 'Tab'], 'prapa'],
				[['Enter'], 'hap një lidhje, shtyp një buton'],
				[['Hapësira'], 'shtyp një buton, shëno një kuti'],
				[['←', '→'], 'lëviz nëpër skeda, lista dhe rrëshqitës'],
				[['Esc'], 'mbyll dritaret dhe menutë']
			]
		},
		verstaendlich: {
			titel: 'Gjuhë e qartë, gabime të qarta',
			text: 'Fjalitë e shkurtra ndihmojnë këdo. Ky është i njëjti njoftim, i vështirë dhe i lehtë:',
			schwer: 'E vështirë',
			leicht: 'E lehtë',
			schwerText:
				'Ushtrimi i së drejtës së anulimit lejohet në përputhje me afatet e përcaktuara në pikën 4.2 të kushteve të përgjithshme.',
			leichtText: 'Mund ta anulosh biletën deri 1 orë para filmit. Paratë t’i kthejmë.'
		},
		robust: {
			titel: 'Kod i pastër për çdo program',
			text: 'Lexuesit e ekranit lexojnë kodin, jo dizajnin. Një buton i vërtetë i sjell të gjitha vetë.',
			falsch: 'Gabim',
			richtig: 'Saktë',
			wort: 'Tjetri',
			falschText: 'Vetëm me maus. Lexuesi i ekranit thotë vetëm „Tjetri“.',
			richtigText: 'Tab, Enter dhe Hapësira funksionojnë. Dëgjon „Tjetri, buton“.'
		}
	},
	check: {
		titel: 'Sa e aksesueshme është faqja jote?',
		vorspann:
			'Shëno çfarë di të bëjë tashmë faqja jote. Pikët llogariten menjëherë. Më poshtë mund ta testosh automatikisht këtë faqe ose kodin tënd.',
		listeTitel: 'Lista e kontrollit',
		wieTesten: 'Si ta testosh',
		punkte: [
			[
				'wahrnehmbar',
				'Çdo imazh ka një tekst alternativ të përshtatshëm ose alt="".',
				'Kalo me lexuesin e ekranit mbi çdo imazh. A dëgjon atë që ka rëndësi?',
				'1.1.1'
			],
			[
				'wahrnehmbar',
				'Videot kanë titra, audioja ka transkript.',
				'Fik zërin. A e kupton përsëri gjithçka?',
				'1.2.2'
			],
			[
				'wahrnehmbar',
				'Teksti ka kontrast të paktën 4,5 me 1.',
				'Kontrollo ngjyrat me kontrolluesin e kontrastit në këtë faqe.',
				'1.4.3'
			],
			[
				'wahrnehmbar',
				'Informacioni nuk jepet vetëm me ngjyrë.',
				'Zgjidh „Pa ngjyra“ në kokpit. A është gjithçka ende e qartë?',
				'1.4.1'
			],
			[
				'bedienbar',
				'Gjithçka funksionon me tastierë.',
				'Lëre mausin. A arrin kudo me Tab, Enter dhe Escape?',
				'2.1.1'
			],
			[
				'bedienbar',
				'Fokusi duket gjithmonë qartë.',
				'Shtyp disa herë Tab. A e sheh gjithmonë ku je?',
				'2.4.7'
			],
			[
				'bedienbar',
				'Ka një lidhje kalimi te përmbajtja.',
				'Hap faqen dhe shtyp një herë Tab. A del së pari „Kalo te përmbajtja kryesore“?',
				'2.4.1'
			],
			[
				'bedienbar',
				'Asgjë nuk pulson, lëvizja mund të ndalet.',
				'Ndiz „Zvogëlo lëvizjen“ në sistem. A ndalon gjithçka?',
				'2.2.2, 2.3.1'
			],
			[
				'verstaendlich',
				'Gjuha e faqes është caktuar.',
				'Shiko kodin: a ka elementi <html> atributin lang?',
				'3.1.1'
			],
			[
				'verstaendlich',
				'Çdo fushë e formularit ka një etiketë të dukshme.',
				'Plotëso formularin. A e di çfarë shkon në çdo fushë?',
				'3.3.2'
			],
			[
				'verstaendlich',
				'Gabimet shpjegohen me tekst.',
				'Dërgoje formularin bosh. A thuhet çfarë nuk shkon dhe si rregullohet?',
				'3.3.1'
			],
			[
				'robust',
				'Butonat dhe lidhjet kanë një emër të qartë.',
				'Dëgjo listën e të gjitha lidhjeve në lexuesin e ekranit. A kuptohet çdo lidhje më vete?',
				'2.4.4, 4.1.2'
			],
			[
				'robust',
				'Testuar me një lexues ekrani të vërtetë.',
				'Testo me NVDA (Windows) ose VoiceOver (Mac dhe iPhone).',
				'4.1.2'
			]
		],
		score: 'Pikët',
		vonHundert: 'nga 100',
		erfuellt: '{n} nga {gesamt} të plotësuara',
		stufen: ['Ende shumë barriera', 'Në rrugë të mirë', 'Pothuajse gati', 'Shembullore'],
		ansage: 'Pikët {n} nga 100. {stufe}.',
		leeren: 'Pastro listën',
		autoTitel: 'Test i shpejtë automatik',
		autoText:
			'Kontrollon 10 rregulla që një program mund t’i dallojë. Gjithçka tjetër mund ta kontrollojë vetëm një njeri.',
		dieseSeite: 'Testo këtë faqe',
		eigenerCode: 'Testo kodin tënd HTML',
		codeLabel: 'Kodi yt HTML',
		codeHinweis:
			'Ngjit kodin e një faqeje. Ai kontrollohet vetëm në shfletuesin tënd dhe nuk dërgohet.',
		beispiel: 'Fut një shembull me gabime',
		beispielCode:
			'<html>\n<head><title></title></head>\n<body>\n  <div class="logo"><img src="logo.png"></div>\n  <h3>Mirë se vini</h3>\n  <input placeholder="E-mail">\n  <button><svg viewBox="0 0 24 24"></svg></button>\n  <a href="/me-shume"></a>\n</body>\n</html>',
		codePruefen: 'Kontrollo kodin',
		codeLeer: 'Ngjit fillimisht kod HTML.',
		ergebnisSeite: 'Rezultati për këtë faqe',
		ergebnisCode: 'Rezultati për kodin tënd',
		bestanden: '{n} nga {gesamt} rregulla kaluan',
		ansageAuto: 'Testi i shpejtë mbaroi: {n} nga {gesamt} rregulla kaluan.',
		stellen: '{n} vende',
		stelle: '1 vend',
		ok: 'kalon',
		nichtOk: 'nuk kalon',
		regeln: [
			['titel', 'Faqja ka një titull'],
			['lang', 'Gjuha është caktuar'],
			['h1', 'Saktësisht një titull kryesor (h1)'],
			['ebenen', 'Pa kërcime në nivelet e titujve'],
			['alt', 'Imazhet kanë tekst alternativ'],
			['tasten', 'Butonat kanë emër'],
			['links', 'Lidhjet kanë emër'],
			['labels', 'Fushat kanë etiketë'],
			['sprung', 'Ka një lidhje kalimi'],
			['bereiche', 'Zonat header, nav, main dhe footer']
		],
		grenze:
			'Testet automatike gjejnë vetëm një pjesë të problemeve. Testo gjithmonë edhe me tastierë dhe me lexues ekrani.'
	},
	erklaerung: {
		titel: 'Deklarata e aksesueshmërisë',
		text: 'Kontrolli yt bëhet një draft. Çdo pikë që nuk e ke shënuar ende shfaqet si mangësi e njohur. Sipas Aktit Evropian për Aksesueshmërinë, shumë dyqane dhe shërbime online duhet ta publikojnë një deklaratë të tillë.',
		hinweis: 'Një draft, jo këshillë ligjore. Kërko ta kontrollojë dikush para se ta publikosh.',
		name: 'Emri i faqes',
		url: 'Adresa',
		urlHinweis: 'Për shembull https://shop.beispiel.al',
		email: 'Email për komente',
		stand: 'Sa mirë i plotëson faqja WCAG 2.2 AA?',
		standInfo: 'Propozim nga pikët e tua: {n} nga 100.',
		stati: ['Plotësisht', 'Pjesërisht', 'Ende jo'],
		methode: 'Si u kontrollua?',
		methoden: ['Vetëvlerësim', 'Vlerësim nga ekspertë'],
		vorschau: 'Parapamje',
		kopieren: 'Kopjo tekstin',
		kopiert: 'Deklarata u kopjua.',
		speichern: 'Ruaje si skedar teksti',
		datei: 'deklarata-aksesueshmeria.txt',
		gespeichert: 'Skedari u ruajt.',
		vorlage: {
			titel: 'Deklarata e aksesueshmërisë',
			einleitung:
				'{name} duhet të jetë e përdorshme për të gjithë: me maus, tastierë, lexues ekrani ose zmadhim. Baza janë WCAG 2.2 (niveli AA), standardi EN 301 549 dhe Akti Evropian për Aksesueshmërinë (EAA).',
			standTitel: 'Gjendja e përputhshmërisë',
			stand: [
				'Kjo faqe i plotëson plotësisht WCAG 2.2 AA.',
				'Kjo faqe i plotëson pjesërisht WCAG 2.2 AA.',
				'Kjo faqe ende nuk i plotëson WCAG 2.2 AA.'
			],
			lueckenTitel: 'Mangësi të njohura',
			keineLuecken: 'Për momentin nuk dimë për asnjë mangësi.',
			lueckenText: 'Këto pika nuk janë zgjidhur ende. Po punojmë për to:',
			pruefungTitel: 'Si e kontrolluam',
			pruefung: '{methode} më {datum}.',
			kontaktTitel: 'Komente dhe kontakt',
			kontakt:
				'Diçka nuk funksionon për ty? Na shkruaj në {email}. Do të përgjigjemi sa më shpejt dhe do të të ndihmojmë në një mënyrë tjetër.',
			kontaktOhne:
				'Diçka nuk funksionon për ty? Na shkruaj përmes formularit tonë të kontaktit. Do të përgjigjemi sa më shpejt dhe do të të ndihmojmë në një mënyrë tjetër.',
			durchsetzungTitel: 'Nëse nuk vjen zgjidhje',
			durchsetzung:
				'Nëse nuk merr një përgjigje të kënaqshme, mund t’i drejtohesh autoritetit përgjegjës për mbikëqyrjen e tregut.',
			standardName: 'Kjo faqe'
		}
	},
	studio: {
		titel: 'Studioja.',
		vorspann:
			'Punkto ndërton faqe interneti që mund t’i përdorë kushdo. Me maus, tastierë, zë ose lexues ekrani.',
		name: {
			titel: 'Pse Punkto?',
			text: 'Punkto vjen nga „Punkt“, fjala gjermane për pikë. Në alfabetin Braille, gjashtë pika formojnë një shkronjë. Te fokusi, një pikë tregon ku je. Nga pika të vogla lind një ueb për të gjithë.'
		},
		mission: {
			titel: 'Misioni ynë',
			text: 'Aksesueshmëri që nga skica e parë. Pa mbulesa, pa justifikime. E bukura dhe e përdorshmja shkojnë bashkë.'
		},
		arbeit: {
			titel: 'Si punojmë',
			schritte: [
				['Testojmë', 'Me tastierë, lexues ekrani dhe njerëz me aftësi të kufizuara.'],
				['Dizajnojmë', 'Kontrast, gjuhë e qartë dhe objektiva të mëdha që në fillim.'],
				['Ndërtojmë', 'Fillimisht HTML semantik, ARIA vetëm kur duhet.'],
				['Shoqërojmë', 'Trajnime dhe një deklaratë e sinqertë aksesueshmërie.']
			]
		},
		werte: {
			titel: 'Çfarë ka rëndësi për ne',
			liste: [
				['Asgjë për ne pa ne.', 'Testojmë me njerëzit për të cilët ndërtojmë.'],
				['Të sinqertë, jo perfektë.', 'Themi çfarë mungon ende.'],
				['E bukur dhe e aksesueshme.', 'Kjo nuk është kontradiktë.']
			]
		},
		team: {
			titel: 'Kush qëndron pas',
			text: 'Ideja, marka, dizajni, kodi dhe tekstet: {autor}.'
		},
		anfragen: 'Nis një projekt'
	},
	labor: {
		titel: 'Një kinema, dy versione.',
		vorspann:
			'Laboratori ynë i drejtpërdrejtë është një kinema e trilluar, klienti ynë shembull. Versioni „Para“ ka gabime tipike, versioni „Pas“ është i aksesueshëm. Në fund të çdo faqeje ka një shirit të verdhë me raport, lexues ekrani dhe perde ekrani.',
		sprachHinweis:
			'Faqet e laboratorit janë në gjermanisht. Ato tregojnë faqen e një kinemaje gjermane.',
		punkte: 'nga 100 pikë',
		oeffnen: 'Hap versionin {titel}',
		versionen: [
			{
				pfad: '/vorher',
				titel: 'Para',
				punkte: 19,
				text: 'Kështu ndërtohen shumë faqe: të bukura, por vetëm me maus. Plus 6 kurthe (dark patterns) te arka.',
				warnung:
					'Kujdes: kjo faqe ka qëllimisht tekst që lëviz dhe një fushë që pulson një herë në sekondë. Me „Animacionet“ të fikura në kokpit gjithçka ndalon.',
				bild: '/vergleich/tastatur-vorher.webp',
				alt: 'Parapamje e versionit Para, me elementet që funksionojnë vetëm me maus të shënuara me të kuqe.'
			},
			{
				pfad: '/nachher',
				titel: 'Pas',
				punkte: 100,
				text: 'I njëjti dizajn, por i aksesueshëm sipas WCAG 2.2 AA. Rezervon me tastierë dhe me lexues ekrani.',
				warnung: '',
				bild: '/vergleich/tastatur-nachher.webp',
				alt: 'Parapamje e versionit Pas, me rrugën e tastit Tab nëpër të gjithë filmat.'
			}
		],
		vergleichTitel: 'Krahaso me rrëshqitësin',
		vergleich: {
			legende: 'Çfarë do të krahasosh?',
			vorher: 'Para',
			nachher: 'Pas',
			regler: 'Krahaso para dhe pas',
			wert: 'Duken {n} përqind të versionit Para'
		},
		vergleiche: [
			{
				id: 'sehen',
				titel: 'Me daltonizëm jeshil',
				altVorher:
					'Para, me daltonizëm jeshil: të gjitha vendet kanë pothuajse të njëjtën ngjyrë. Nuk shihet cilat janë të lira.',
				altNachher:
					'Pas, me daltonizëm jeshil: vendet e zëna kanë vija dhe një X. Vendet e lira janë bosh, vendet për karrige me rrota kanë një simbol.',
				text: 'Rreth një në dymbëdhjetë burra ka daltonizëm të kuq-jeshil. Para, vetëm ngjyra tregon nëse një vend është i lirë. Pas, këtë e tregojnë forma dhe motivi.'
			},
			{
				id: 'tastatur',
				titel: 'Me tastierë',
				altVorher:
					'Para: korniza të kuqe tregojnë gjithçka që funksionon vetëm me maus. Filmat dhe oraret nuk arrihen me Tab.',
				altNachher:
					'Pas: një rrugë e verdhë me numra të çon me Tab nëpër të gjithë filmat dhe oraret.',
				text: 'Shumë njerëz nuk përdorin maus. Para, filmat janë të paarritshëm për ta. Pas, tasti Tab të çon kudo.'
			},
			{
				id: 'screenreader',
				titel: 'Me lexues ekrani',
				altVorher:
					'Para, në lexuesin e ekranit: logoja quhet logo-lumi.svg dhe tabela me drita lexohet shkronjë pas shkronje.',
				altNachher:
					'Pas, në lexuesin e ekranit: një listë e qartë me banner, navigim, lidhje dhe tituj.',
				text: 'Lexuesi i ekranit nuk e sheh dizajnin. Para, dëgjon emra skedarësh dhe shkronja të veçuara. Pas, një strukturë të qartë.'
			}
		]
	},
	hoeren: {
		titel: 'Dëgjoje.',
		vorspann:
			'Afërsisht kështu tingëllon një lexues ekrani në faqen Pas. Për çdo element thotë emrin, rolin dhe gjendjen. Zëri vjen drejtpërdrejt nga shfletuesi yt.',
		abspielen: 'Luaj',
		anhalten: 'Ndalo',
		leer: 'Titrat shfaqen këtu.',
		transkript: 'Transkripti',
		zeilen: [
			'Kino Lumi: programi dhe biletat. Faqe interneti.',
			'Kalo te përmbajtja, lidhje.',
			'Menuja kryesore, navigim, listë, 4 elemente.',
			'Këtë javë në Kino Lumi, titull niveli 1.',
			'Treni i natës për në Durrës në orën 20:15, buton, i zgjedhur.',
			'Rreshti C, vendi 5, buton, i pazgjedhur.',
			'Vendi C5 u zgjodh. 1 vend, 8 euro.'
		]
	},
	stimme: {
		eingebaut: 'Zëri: eSpeak NG, i integruar në faqe (si te lexuesi i ekranit NVDA)',
		name: 'Zëri: {name}',
		fehltTitel: 'Kjo pajisje nuk ka zë për këtë gjuhë.',
		fehltText:
			'Prandaj teksti mund të tingëllojë gabim. Microsoft Edge ka zëra shqip (Anila dhe Ilir). Në Windows mund të shtosh një gjuhë me zë te Cilësimet > Ora dhe gjuha.',
		keine: 'Shfletuesi yt nuk di të lexojë me zë. Thjesht lexo transkriptin.'
	},
	fragen: {
		titel: 'Pyetje kritike.',
		vorspann: 'Këto pyetje dalin pothuajse gjithmonë. Ja përgjigje të shkurtra dhe të sinqerta.',
		oeffnen: 'Te kontrolli vetjak',
		liste: [
			[
				'A nuk mjafton një shtojcë që i bën të gjitha automatikisht?',
				'Jo. Këto „mbulesa“ (overlays) nuk e rregullojnë kodin. Në vitin 2025 agjencia amerikane FTC e detyroi kompaninë accessiBe të paguante 1 milion dollarë, sepse premtonte pikërisht këtë.'
			],
			[
				'Lighthouse jep 100 pikë. A mbaruam?',
				'Jo. Testet automatike gjejnë vetëm një pjesë të gabimeve. Nëse një tekst alternativ ka kuptim, këtë e kontrollon vetëm një njeri. Testo gjithmonë me tastierë dhe me lexues ekrani.'
			],
			[
				'A është aksesueshmëria vetëm për të verbrit?',
				'Jo. Ajo ndihmon njerëzit me shikim të dobët, të shurdhrit, njerëzit me dridhje ose ADHD, të moshuarit dhe këdo që ka vetëm një dorë të lirë.'
			],
			[
				'A nuk kërkon shumë më tepër punë?',
				'Pothuajse jo në fillim. Një <button> i vërtetë është madje më pak kod se një <div> me logjikë tastiere të bërë vetë. Shtrenjtohet vetëm kur rindërton gjithçka më vonë.'
			],
			[
				'A e bën aksesueshmëria dizajnin të mërzitshëm?',
				'Jo. Kjo faqe ka ngjyra të forta, shkronja shumë të mëdha dhe animacione. Gjithçka respekton „lëvizjen e zvogëluar“ dhe funksionon me tastierë dhe me lexues ekrani.'
			]
		]
	},
	glossar: {
		titel: 'Fjalorth.',
		vorspann: 'Fjalë të vështira, të shpjeguara thjesht.',
		begriffe: [
			['WCAG', 'Rregullat e aksesueshmërisë në ueb, nga W3C. Versioni aktual është 2.2.'],
			[
				'Lexues ekrani',
				'Një program që e lexon faqen me zë. Për shembull NVDA, JAWS ose VoiceOver.'
			],
			[
				'Tekst alternativ',
				'Një tekst i shkurtër që përshkruan një imazh. Lexuesi i ekranit e lexon me zë.'
			],
			['Kontrast', 'Dallimi në ndriçim mes tekstit dhe sfondit.'],
			['Fokus', 'Elementi që merr tastierën tani. E dallon nga korniza.'],
			[
				'ARIA',
				'Atribute shtesë që i tregojnë më shumë lexuesit të ekranit. Së pari HTML, pastaj ARIA.'
			],
			[
				'Zonë (landmark)',
				'Një pjesë e faqes si header, nav, main ose footer. Mund të kalosh drejt e atje.'
			],
			[
				'EAA, BFSG, BaFG',
				'Ligji i BE-së dhe versionet e tij në Gjermani dhe Austri. Vlejnë që nga 28 qershori 2025.'
			]
		]
	},
	kontakt: {
		titel: 'Le të flasim.',
		vorspann:
			'Po planifikon një faqe interneti, një dyqan ose një aplikacion? Na trego. Ne të tregojmë si funksionon për të gjithë.',
		anfragen: 'Nis një projekt',
		punkte: [
			['Kontroll i shkurtër falas', 'Testojmë një faqe me tastierë dhe me lexues ekrani.'],
			['Gjuhë e qartë', 'Asnjë fjalë teknike pa shpjegim.'],
			['Përgjigje e sinqertë', 'Edhe kur përgjigjja është „jo ende“.']
		],
		demo: 'Shënim: formulari është një parapamje dhe ende nuk dërgon asgjë.'
	},
	anfrage: {
		titel: 'Nis një projekt',
		intro: 'Fushat e shënuara „e detyrueshme“ duhet të plotësohen. Gabimet t’i tregojmë menjëherë.',
		pflicht: 'e detyrueshme',
		optional: 'opsionale',
		schliessen: 'Mbyll kërkesën',
		name: 'Emri',
		nameLeer: 'Shkruaj emrin tënd.',
		email: 'E-mail',
		emailHinweis: 'Për shembull emri@kompania.al',
		emailLeer: 'Shkruaj adresën tënde të e-mailit.',
		emailFalsch:
			'Adresa e e-mailit ka nevojë për një @ dhe një pikë, për shembull emri@kompania.al.',
		firma: 'Kompania ose organizata',
		art: 'Për çfarë bëhet fjalë?',
		arten: ['Kontroll (auditim)', 'Ridizajnim faqeje', 'Faqe e re', 'Trajnim'],
		artLeer: 'Zgjidh për çfarë bëhet fjalë.',
		zeit: 'Kur të fillojë?',
		zeiten: ['Sa më shpejt', 'Pas 1 deri në 3 muaj', 'Më vonë'],
		nachricht: 'Mesazhi',
		nachrichtHinweis: 'Të paktën 20 shenja.',
		nachrichtLeer: 'Na shkruaj shkurt për çfarë bëhet fjalë.',
		nachrichtKurz: 'Mesazhi është shumë i shkurtër. Edhe {n} shenja.',
		zeichen: 'Edhe {n} nga {max} shenja',
		zeichenAnsage: 'Edhe {n} shenja.',
		zustimmung: 'Pranoj që Punkto të përdorë të dhënat e mia për të më përgjigjur.',
		zustimmungLeer: 'Të lutem prano, që të mund të të përgjigjemi.',
		senden: 'Dërgo kërkesën',
		abbrechen: 'Anulo',
		fehlerTitel1: 'Të lutem kontrollo 1 fushë:',
		fehlerTitel: 'Të lutem kontrollo {n} fusha:',
		ansageFehler: 'Kërkesa ka {n} gabime. Lista është në krye të formularit.',
		danke: 'Faleminderit, {name}!',
		dankeText:
			'Të gjitha të dhënat janë të plota. Shënim: formulari është një parapamje, nuk u dërgua asgjë.',
		fertig: 'Mbyll'
	},
	fuss: {
		erklaerungTitel: 'Deklarata e aksesueshmërisë',
		erklaerung:
			'Kjo faqe synon nivelin AA të WCAG 2.2, në shumë vende edhe AAA. U testua me tastierë, me zmadhim deri në 400%, me temat e kontrastit të Windows, me axe-core dhe me raportin tonë. Një test me përdorues të vërtetë të lexuesve të ekranit ende mungon. Diçka nuk funksionon?',
		erklaerungLink: 'Na shkruaj',
		projektTitel: 'Projekti',
		vorher: 'Versioni Para (në gjermanisht)',
		nachher: 'Versioni Pas (në gjermanisht)',
		quellenTitel: 'Burimet',
		marke: 'Studio për një ueb të aksesueshëm',
		credits:
			'Dizajni dhe kodi: {autor}, {datum}. Ndërtuar me SvelteKit, Svelte 5 dhe Tailwind CSS. Shkronjat: Syne, Plus Jakarta Sans dhe JetBrains Mono. Shkronja për lexim: Atkinson Hyperlegible nga Braille Institute.'
	},
	cockpit: {
		taste: 'Aksesueshmëria',
		titel: 'Përshtat faqen',
		untertitel: 'Vlen menjëherë dhe ruhet në këtë pajisje.',
		schliessen: 'Mbyll kokpitin',
		ansicht: 'Pamja',
		farbschema: 'Skema e ngjyrave',
		schemata: ['Sistemi', 'E çelët', 'E errët'],
		schrift: 'Madhësia e tekstit',
		zeilen: 'Hapësira mes rreshtave',
		zeilenArten: ['Normale', 'E gjerë', 'Shumë e gjerë'],
		kontrast: ['Kontrast i lartë', 'E zezë, e bardhë dhe e verdhë. Të paktën 7 me 1.'],
		abstand: ['Më shumë hapësirë', 'Shkronjat dhe fjalët më larg njëra-tjetrës.'],
		leseschrift: [
			'Shkronja për lexim',
			'Atkinson Hyperlegible nga Braille Institute: çdo shkronjë duket ndryshe, edhe I, l dhe 1.'
		],
		legasthenie: [
			'Shkronja për disleksi',
			'OpenDyslexic: shkronjat janë më të rënda poshtë. Disa njerëzve ua lehtëson leximin.'
		],
		bewegungTitel: 'Lëvizja dhe fokusi',
		animationen: ['Animacionet', 'Të fikura: asgjë nuk lëviz më, as gjatë rrëshqitjes.'],
		fokusmodus: [
			'Modaliteti i fokusit',
			'Më pak shpërqendrim: pa dekor, vetëm seksioni në mes është i ndriçuar.'
		],
		hervorheben: [
			'Thekso fokusin dhe lidhjet',
			'Kornizë shumë e trashë, të gjitha lidhjet të nënvizuara.'
		],
		lesenTitel: 'Ndihma për leximin',
		vorlesen: 'Lexo me zë nga këtu',
		vorlesenInfo:
			'Lexon nga pjesa që sheh tani. Këshillë: shëno fillimisht një tekst, atëherë lexon vetëm atë.',
		vorlesenKein: 'Shfletuesi yt nuk di të lexojë me zë.',
		stimme: 'Zëri dhe theksi',
		stimmeAuto: 'Automatik (zëri më i mirë)',
		stimmeEspeak: 'eSpeak NG (i integruar në faqe)',
		tempo: 'Shpejtësia e të folurit',
		probe: 'Dëgjo një provë',
		probeText: 'Përshëndetje! Kështu tingëlloj kur lexoj me zë.',
		ansageStimme: 'Zëri: {name}.',
		lineal: ['Vizorja e leximit', 'Një shirit i ndritshëm ndjek mausin, pjesa tjetër errësohet.'],
		farbeTitel: 'Provo shikimin e ngjyrave',
		farbeInfo: 'E tregon gjithë faqen siç e shohin njerëzit me daltonizëm.',
		farbsichten: ['Normale', 'Pa të kuqen', 'Pa të gjelbrën', 'Blu-e verdhë', 'Pa ngjyra'],
		pruefenTitel: 'Mjete testimi',
		visualizer: [
			'Vizualizuesi i lexuesit të ekranit',
			'Kur shtyp Tab, tregon çfarë thotë një lexues ekrani dhe vizaton rrugën tënde në faqe.'
		],
		alttexte: [
			'Shfaq tekstet alternative',
			'Shkruan tekstin alternativ pranë çdo imazhi. Imazhet dekorative dhe tekstet që mungojnë shënohen.'
		],
		befehle: 'Hap komandat',
		tastaturTitel: 'Tastiera',
		kuerzel: ['Shkurtoret e tastierës', 'Për shembull B për këtë kokpit, V për leximin me zë.'],
		alleKuerzel: 'Shiko të gjitha shkurtoret',
		zuruecksetzen: 'Rivendos gjithçka',
		an: '{name} u aktivizua.',
		aus: '{name} u çaktivizua.',
		ansageSchema: 'Skema e ngjyrave: {name}.',
		ansageSchrift: 'Madhësia e tekstit {n} përqind.',
		ansageZeilen: 'Hapësira mes rreshtave: {name}.',
		ansageFarbe: 'Shikimi i ngjyrave: {name}.',
		ansageReset: 'Të gjitha cilësimet u rivendosën.',
		ansageTempo: 'Shpejtësia e të folurit {n}.',
		profileTitel: 'Profile të shpejta',
		profileInfo: 'Një klikim aktivizon disa ndihma njëherësh. Një klikim tjetër i çaktivizon.',
		profile: [
			{
				id: 'sehen',
				name: 'Shikimi',
				text: 'Tekst 130%, shkronja për lexim, kontrast i lartë, fokus i fortë'
			},
			{
				id: 'lesen',
				name: 'Leximi',
				text: 'Shkronja për disleksi, më shumë hapësirë, vizore leximi'
			},
			{ id: 'ruhe', name: 'Qetësia', text: 'Modaliteti i fokusit, pa animacione' },
			{
				id: 'tastatur',
				name: 'Tastiera',
				text: 'Fokus i fortë, shkurtore, rruga e Tab-it e dukshme'
			}
		],
		ansageProfilAn: 'Profili {name} u aktivizua: {text}.',
		ansageProfilAus: 'Profili {name} u çaktivizua.',
		screenreader: [
			'Nis simulatorin e lexuesit të ekranit',
			'Ekran i zi, vetëm tastierë dhe zë. Tasti R.'
		]
	},
	kuerzel: {
		strg: 'Ctrl',
		titel: 'Shkurtoret e tastierës',
		schliessen: 'Mbyll shkurtoret e tastierës',
		benutzen: ['Përdor shkurtoret e tastierës', 'Fiki nëse përdor komandimin me zë.'],
		aufSeite: 'Në këtë faqe',
		feld: 'Jo kur shkruan në një fushë.',
		liste: [
			['?', 'Hap këtë përmbledhje'],
			['B', 'Përshtat aksesueshmërinë (kokpiti)'],
			['V', 'Lexo me zë nga këtu, sërish: pauzë'],
			['L', 'Ndiz ose fik vizoren e leximit'],
			['F', 'Ndiz ose fik modalitetin e fokusit'],
			['S', 'Ndiz ose fik vizualizuesin e lexuesit të ekranit'],
			['T', 'Ndiz ose fik tekstet alternative'],
			['R', 'Ndiz ose fik simulatorin e lexuesit të ekranit'],
			['Ctrl K', 'Hap komandat (në Mac: Cmd K)'],
			['D', 'E çelët ose e errët'],
			['K', 'Ndiz ose fik kontrastin e lartë'],
			['A', 'Ndiz ose fik animacionet'],
			['+', 'Tekst më i madh'],
			['-', 'Tekst më i vogël']
		],
		ueberall: 'Kudo në ueb',
		allgemein: [
			['Tab', 'Te lidhja ose fusha tjetër'],
			['Shift + Tab', 'Një hap prapa'],
			['Enter', 'Hap një lidhje, shtyp një buton'],
			['Hapësira', 'Çelësat dhe kutitë e shënimit'],
			['Shigjetat', 'Skedat, zgjedhjet, rrëshqitësit, harta e sallës'],
			['Esc', 'Mbyll një menu, një dialog ose leximin me zë']
		],
		ansage: 'Shkurtoret e tastierës {an}.',
		an: 'u aktivizuan',
		aus: 'u çaktivizuan'
	},
	visualizer: {
		region: 'Vizualizuesi i lexuesit të ekranit',
		sagt: 'Një lexues ekrani thotë:',
		rolle: 'Roli',
		name: 'Emri',
		zustand: 'Gjendja',
		ohneName: 'pa emër',
		keinZustand: 'asnjë',
		schritt: 'Hapi Tab {n}',
		start:
			'Shtyp Tab. Këtu shfaqet çfarë lexon një lexues ekrani. Rruga e verdhë tregon ku ke kaluar.',
		leeren: 'Fshi rrugën',
		aus: 'Fike',
		ebene: 'titull niveli {n}',
		rollen: {
			link: 'lidhje',
			button: 'buton',
			textbox: 'fushë teksti',
			checkbox: 'kuti shënimi',
			radio: 'buton opsioni',
			combobox: 'listë zgjedhjeje',
			slider: 'rrëshqitës',
			switch: 'çelës',
			img: 'imazh',
			navigation: 'navigim',
			main: 'kryesore',
			banner: 'banner',
			contentinfo: 'informacion',
			region: 'zonë',
			form: 'formular',
			search: 'kërkim',
			list: 'listë',
			listbox: 'listë',
			option: 'opsion',
			group: 'grup',
			dialog: 'dialog',
			tab: 'skedë',
			tablist: 'listë skedash',
			tabpanel: 'përmbajtje skede',
			menuitem: 'element menuje'
		},
		zustaende: {
			markiert: 'i shënuar',
			nichtMarkiert: 'i pashënuar',
			ausgewaehlt: 'i zgjedhur',
			nichtAusgewaehlt: 'i pazgjedhur',
			an: 'aktiv',
			aus: 'joaktiv',
			erweitert: 'i hapur',
			reduziert: 'i mbyllur',
			aktuell: 'aktual',
			abgeblendet: 'i padisponueshëm',
			erforderlich: 'i detyrueshëm',
			ungueltig: 'hyrje e pavlefshme',
			gedrueckt: 'i shtypur',
			nichtGedrueckt: 'i pashtypur'
		}
	},
	alttext: {
		fehlt: 'Pa tekst alternativ!',
		deko: 'Dekor (alt="")',
		label: 'Alt: {text}',
		aria: 'Emri: {text}'
	},
	befehle: {
		titel: 'Komandat',
		suche: 'Kërko një komandë',
		hilfe: 'Shkrimi filtron. Shigjetat zgjedhin, Enter ekzekuton, Escape mbyll.',
		liste: 'Komandat',
		keine: 'Nuk u gjet asnjë komandë. Provo një fjalë tjetër.',
		anzahl: 'U gjetën {n} komanda.',
		anzahl1: 'U gjet 1 komandë.',
		schliessen: 'Mbyll komandat',
		gruppen: { gehe: 'Shko te', sprache: 'Gjuha', ansicht: 'Pamja', werkzeuge: 'Mjetet' },
		ziele: [
			['#hauptinhalt', 'Lart në fillim'],
			['#prinzipien', 'Katër parime'],
			['#parcours', 'Sfida'],
			['#manifest', 'Manifesti'],
			['#spielwiese', 'Fusha e provave'],
			['#hoeren', 'Shembull dëgjimi'],
			['#fragen', 'Pyetje kritike'],
			['#glossar', 'Fjalorth']
		],
		sprache: 'Ndrysho gjuhën: {name}',
		anfrage: 'Nis një projekt',
		pruefen: 'Testo automatikisht këtë faqe',
		profil: 'Profil i shpejtë: {name}'
	},
	vorlesen: {
		region: 'Lexim me zë',
		zurueck: 'Paragrafi i mëparshëm',
		pause: 'Pauzë',
		weiter: 'Vazhdo leximin',
		vor: 'Paragrafi tjetër',
		tempo: 'Shpejtësia',
		stopp: 'Ndalo leximin',
		gestartet: 'Leximi me zë filloi.',
		markiert: 'Po lexohet teksti i shënuar.',
		beendet: 'Leximi me zë u ndal.',
		gehtNicht: 'Leximi me zë nuk funksionon tani. Kontrollo nëse pajisja jote ka sintezë zëri.',
		keinBrowser: 'Shfletuesi yt nuk di të lexojë me zë.',
		einstellungen: 'Zëri dhe shpejtësia',
		akzent: 'Zëri dhe theksi',
		andere: 'Pa rajon',
		langsam: 'ngadalë',
		schnell: 'shpejt',
		status: 'Zëri: {stimme}. Shpejtësia: {tempo}.',
		regionen: {
			DE: 'Gjermani',
			AT: 'Austri',
			CH: 'Zvicër',
			LI: 'Lihtenshtajn',
			GB: 'Mbretëria e Bashkuar',
			US: 'SHBA',
			AU: 'Australi',
			CA: 'Kanada',
			IE: 'Irlandë',
			IN: 'Indi',
			NZ: 'Zelandë e Re',
			ZA: 'Afrikë e Jugut',
			SG: 'Singapor',
			FR: 'Francë',
			BE: 'Belgjikë',
			LU: 'Luksemburg',
			AL: 'Shqipëri',
			XK: 'Kosovë',
			MK: 'Maqedoni e Veriut'
		}
	},
	parcours: {
		titel: 'A ia del?',
		vorspann:
			'Gjashtë detyra të vogla, si ato që njerëzit hasin çdo ditë në internet. Fillimisht me barrierat që shumë faqe kanë ende. Pastaj ndez dritën: aksesueshmërinë. Ne masim kohën.',
		tablist: 'Detyrat',
		aufgaben: [
			{
				id: 'kontrast',
				name: 'Kod i zbehtë',
				adresse: 'shop.beispiel.al/gutschein',
				auftrag: 'Shkruaj kodin e kuponit dhe përdore.',
				einsicht:
					'Teksti i zbehtë dhe i hollë duket elegant. Në diell, në një telefon të vjetër ose me sy të dobët, ai thjesht zhduket.'
			},
			{
				id: 'lesen',
				name: 'Mur teksti',
				adresse: 'shop.beispiel.al/agb',
				auftrag: 'Gjej: sa ditë ke kohë për të kthyer një produkt?',
				einsicht:
					'Një mur teksti kërkon forcë. Fjalitë e shkurtra dhe një strukturë e qartë ndihmojnë të gjithë. Sidomos njerëzit me disleksi ose që lexojnë në një gjuhë të huaj.'
			},
			{
				id: 'navigation',
				name: 'Menu e fshehur',
				adresse: 'shop.beispiel.al',
				auftrag: 'Hap faqen “Kontakt”.',
				einsicht:
					'Një menu që funksionon vetëm me maus përjashton këdo që lundron me tastierë, me çelës ose me zë.'
			},
			{
				id: 'formular',
				name: 'Formular enigmë',
				adresse: 'shop.beispiel.al/konto',
				auftrag: 'Krijo një fjalëkalim që faqja e pranon.',
				einsicht:
					'Kur rregullat fshihen, njerëzit duhet të hamendësojnë. Udhëzimet e qarta ua kthejnë kontrollin.'
			},
			{
				id: 'zoom',
				name: 'Zoom 400%',
				adresse: 'bileta.beispiel.al/koncert',
				auftrag: 'Faqja është zmadhuar shumë, si me zoom 400%. Vendos një biletë në shportë.',
				einsicht:
					'Shumë njerëz i zmadhojnë faqet në 200 ose 400%. Një faqe e ngurtë i detyron të kërkojnë anash. Një faqe fleksibël thjesht rirregullohet në një kolonë.'
			},
			{
				id: 'zeit',
				name: 'Afat kohor',
				adresse: 'klinika.beispiel.al/takim',
				auftrag: 'Rezervo një takim te mjeku.',
				einsicht:
					'Një afat kohor vë nën presion këdo që shkruan më ngadalë, përdor teknologji ndihmëse ose ka nevojë të mendojë pak. Më shumë kohë nuk i kushton asgjë faqes.'
			}
		],
		status0: 'ende e pabërë',
		status1: 'bërë një herë',
		status2: 'përfunduar',
		fenster: 'Dritarja e detyrës: {aufgabe}',
		zeit: 'Koha',
		dauerKurz: '{s} sekonda',
		dauerLang: '{m} minuta {s} sekonda',
		dauerLang1: '1 minutë {s} sekonda',
		starten: 'Nis detyrën',
		startenLicht: 'Nis detyrën me dritë',
		nochmal: 'Edhe një herë',
		mitLicht: 'Tani me dritë',
		aufgeben: 'Dorëzohu',
		geschafft: 'Ia dole për {zeit}.',
		aufgegebenText: 'U dorëzove. S’ka problem.',
		keineFehler: 'Asnjë provë e gabuar',
		fehler1: '1 provë e gabuar',
		fehler: '{n} prova të gabuara',
		ansageStart: 'Koha po ecën. {auftrag}',
		ansageFertig: 'Ia dole për {zeit}.',
		ansageAufgegeben: 'U dorëzove. S’ka problem. Pikërisht këtu dorëzohen shumë njerëz, çdo ditë.',
		ansageLichtAn: 'Drita u ndez: aksesueshmëria është aktive.',
		ansageLichtAus: 'Drita u fik: barrierat janë kthyer.',
		licht: 'Drita: aksesueshmëria',
		lichtInfo: 'E njëjta detyrë, pa barriera. Koha fillon nga e para.',
		vergleichTitel: 'Krahasimi yt',
		mitBarrieren: 'Me barriera',
		barrierefrei: 'E aksesueshme',
		offen: 'ende e pabërë',
		aufgegeben: 'u dorëzove',
		vergleich: 'Me dritë ishe {x} herë më i shpejtë.',
		vergleichAufgegeben: 'Me barriera nuk u arrit. Me dritë: {zeit}.',
		vergleichGleich: 'Të dyja herët afërsisht njësoj. Shiko provat e gabuara dhe si u ndjeve.',
		gesamtTitel: 'Rezultati yt.',
		gesamt: 'Me barriera të duhej {a}. Me dritë vetëm {b}.',
		gesamtAufgegeben: 'Në {n} detyra nuk u arrit fare me barriera.',
		gesamtAufgegeben1: 'Në 1 detyrë nuk u arrit fare me barriera.',
		gesamtText:
			'Për ty ishte një provë. Për shumë njerëz është kështu çdo ditë. Aksesueshmëria heq stresin dhe kthen lirinë për t’i bërë gjërat vetë.',
		szenen: {
			kontrast: {
				text: 'Kodi yt i kuponit:',
				srCode: 'Kodi është: {code}',
				label: 'Kodi i kuponit',
				platzhalter: 'Kodi',
				einloesen: 'Përdor',
				vageFehler: 'I pavlefshëm.',
				fehler: 'Kodi nuk është ende i saktë. Kontrollo shenjat në pozicionin {stellen}.',
				ok: 'Kodi u përdor: 10% zbritje.'
			},
			lesen: {
				titel: 'Kthimi',
				saetze: [
					['Ke ', '14 ditë', ' kohë për të kthyer një produkt.'],
					['Afati fillon kur paketa arrin te ti.'],
					['Dërgimi mbrapsht është falas.']
				],
				weitereTitel: 'Afate të tjera',
				weitere: [
					'Dorëzimi: zakonisht brenda 7 ditëve',
					'Porositja e pjesëve rezervë: deri në 30 ditë pas blerjes'
				],
				wand: 'KUSHTET E PËRGJITHSHME neni 7 paragrafi 3 shkronja b në lidhje me nenin 4: Përveç rasteve kur është rënë dakord ndryshe, dorëzimi i mallrave të porositura kryhet rregullisht brenda shtatë (7) ditëve të punës pas lidhjes së kontratës, ndërkohë që vonesat nuk krijojnë asnjë të drejtë dëmshpërblimi; çdo e drejtë tërheqjeje ose kthimi duhet ushtruar nga konsumatori me shkrim brenda një afati prej katërmbëdhjetë (14) ditësh kalendarike nga momenti i marrjes së mallit, ndërsa pjesët rezervë dhe aksesorët mund të porositen sërish deri në tridhjetë (30) ditë pas datës fillestare të blerjes duke treguar numrin e faturës, deri në shterim të gjendjes dhe me kusht që të mos ekzistojnë arsye të tjera përjashtimi sipas pikës 12.',
				frage: 'Sa ditë ke kohë për të kthyer një produkt?',
				optionen: ['7 ditë', '14 ditë', '30 ditë'],
				falsch: 'Nuk është e saktë. Lexoje edhe një herë me kujdes.',
				vageFalsch: 'Gabim.',
				ok: 'E saktë: 14 ditë.'
			},
			navigation: {
				logo: 'Lumi Shop',
				menue: 'Menuja e dyqanit shembull',
				links: ['Dyqani', 'Rreth nesh', 'Ndihmë', 'Kontakt'],
				mehr: 'Më shumë',
				seiten: {
					start: 'Mirë se erdhe në dyqan.',
					shop: 'Dyqani: bileta dhe kupona.',
					ueber: 'Rreth nesh: një dyqan i vogël në Tiranë.',
					hilfe: 'Ndihmë: pyetje dhe përgjigje.',
					kontakt: 'Kontakt: hello@beispiel.al. E gjete!'
				},
				tastaturHinweis:
					'Me tastierë nuk mund të vazhdosh? Pikërisht kjo është barriera. Atëherë “Dorëzohu” është zgjedhja e duhur.'
			},
			formular: {
				label: 'Fjalëkalimi',
				platzhalter: 'Fjalëkalimi',
				weiter: 'Krijo llogarinë',
				vageFehler: 'Gabim 0x3F: të dhëna të pavlefshme.',
				regelHinweis:
					'Shënim: respektoni politikën e fjalëkalimit sipas pikës 4.2 (min. 10 shenja, shifër, shkronjë e madhe, pa hapësira).',
				regelnTitel: 'Fjalëkalimi yt ka nevojë për:',
				regeln: ['të paktën 10 shenja', 'një numër', 'një shkronjë të madhe', 'asnjë hapësirë'],
				fehlt: 'Mungon ende: {liste}.',
				erfuellt: 'plotësuar',
				offen: 'mungon ende',
				zeigen: 'Shfaq fjalëkalimin',
				verbergen: 'Fshih fjalëkalimin',
				ok: 'Llogaria u krijua. Mirë se erdhe!'
			},
			zoom: {
				zoom: 'Zoom 400%',
				bereich: 'Dyqani i biletave, i zmadhuar',
				logo: 'Lumi Tickets',
				werbung: 'Vetëm sot: 20% zbritje për gjithçka!',
				titel: 'Koncert në amfiteatër',
				text: 'Një mbrëmje me muzikë nën qiellin e hapur. Hyrja nga ora 19. Vendet sipas dëshirës.',
				preis: '2 500 lekë',
				anzahl: 'Sasia',
				kaufen: 'Shto në shportë',
				ok1: 'Në shportë: 1 biletë.',
				ok: 'Në shportë: {n} bileta.'
			},
			zeit: {
				praxis: 'Klinika e Parkut',
				keinLimit: 'Pa afat kohor',
				sitzung: 'Seanca: {zeit}',
				abgelaufen: 'Seanca skadoi. Ju lutem filloni përsëri.',
				name: 'Emri',
				email: 'Email',
				email2: 'Përsërit email-in',
				termin: 'Takimi',
				termine: ['E hënë, ora 10:00', 'E martë, ora 14:30', 'E mërkurë, ora 9:00'],
				buchen: 'Rezervo takimin',
				vageFehler: 'Të dhëna të gabuara.',
				felder: ['emri', 'email me @', 'takimi'],
				fehlt: 'Plotëso ende: {liste}.',
				ok: 'U rezervua: {termin}. Shihemi së shpejti!'
			}
		}
	},
	manifest: {
		titel: 'Pse e bëjmë këtë.',
		saetze: [
			'Aksesueshmëria nuk është një shtesë.',
			'Është çasti kur askush nuk ka më nevojë të pyesë.',
			'Një burrë blen vetë biletën e trenit në mesnatë.',
			'Një grua cakton vetë takimin te mjeku.',
			'Një student dërgon vetë aplikimin e tij për punë, me lexues ekrani.',
			'Jo sepse dikush ndihmon.',
			'Por sepse faqja është ndërtuar si duhet.',
			'Kjo është liri.',
			'Dhe ajo fillon te kodi.'
		],
		gold: ['vetë', 'liri', 'kodi'],
		unterschrift: 'Punkto, studio për një web të aksesueshëm'
	},
	spielwiese: {
		titel: 'Provo ta prishësh.',
		vorspann:
			'Katër pjesë që i gjen pothuajse në çdo faqe interneti. Fik rregulla të veçanta dhe shiko menjëherë çfarë di ende një lexues ekrani. Provo gjithçka me maus dhe me tastin Tab.',
		tablist: 'Pjesët',
		tabs: [
			['knopf', 'Butoni'],
			['formular', 'Formulari'],
			['dialog', 'Dialogu'],
			['akkordeon', 'Akordeoni']
		],
		regelnTitel: 'Rregullat',
		regelnInfo: 'Çdo rregull vjen nga WCAG. Fik një dhe provoje pjesën përsëri.',
		stand: '{n} nga {m} rregulla aktive',
		alleAn: 'Ndiz të gjitha rregullat',
		alleAus: 'Fik të gjitha rregullat',
		ansageAlleAn: 'Të gjitha rregullat janë aktive. Pjesa është e aksesueshme.',
		ansageAlleAus: 'Të gjitha rregullat janë fikur. Pjesa ka tani {n} gabime.',
		heil: 'E aksesueshme',
		kaputt: '{n} gabime të futura',
		kaputt1: '1 gabim i futur',
		sieht: 'Çfarë merr një lexues ekrani',
		sagt: 'Një lexues ekrani thotë: “{text}”',
		sagtNichts: 'Një lexues ekrani nuk thotë asgjë këtu.',
		anhoeren: 'Dëgjo',
		rolle: 'Roli',
		name: 'Emri',
		zustand: 'Gjendja',
		beschreibung: 'Përshkrimi',
		tastatur: 'Tastiera',
		keineRolle: 'asnjë',
		keinName: 'pa emër',
		keinZustand: 'asnjë',
		keineBeschreibung: 'asnjë',
		erreichbar: 'arrihet me Tab',
		nichtErreichbar: 'nuk arrihet me Tab',
		quellen: {
			'aria-labelledby': 'nga aria-labelledby',
			'aria-label': 'nga aria-label',
			value: 'nga value',
			label: 'nga <label>',
			alt: 'nga alt',
			legend: 'nga <legend>',
			inhalt: 'nga teksti brenda elementit',
			title: 'nga title (i dobët)',
			placeholder: 'vetëm nga teksti ndihmës (i dobët)'
		},
		code: 'Shiko kodin HTML',
		codeInfo: 'Lexohet drejtpërdrejt nga faqja. Ndryshon me çdo çelës.',
		knopf: {
			kopf: 'Buton me ikonë',
			hinweis: 'Kliko zemrën. Ose shko atje me Tab dhe shtyp hapësirën.',
			name: 'Ruaj',
			gemerkt: 'U ruajt',
			nichtGemerkt: 'Nuk është ruajtur',
			regeln: [
				{
					id: 'element',
					name: 'Element i vërtetë <button>',
					text: 'Përndryshe nuk arrihet me Tab. As Enter dhe hapësira nuk bëjnë asgjë.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'name',
					name: 'Emër për lexuesit e ekranit',
					text: 'Një zemër pa tekst quhet thjesht “buton”. aria-label i jep emrin “Ruaj”.',
					wcag: '4.1.2'
				},
				{
					id: 'zustand',
					name: 'Thuaj gjendjen',
					text: 'aria-pressed thotë “i shtypur” ose “i pashtypur”. Një lexues ekrani nuk e sheh ngjyrën.',
					wcag: '4.1.2'
				},
				{
					id: 'fokus',
					name: 'Fokus i dukshëm',
					text: 'Një kornizë tregon ku është tastiera tani.',
					wcag: '2.4.7'
				},
				{
					id: 'groesse',
					name: 'Mjaft i madh',
					text: 'Të paktën 24 me 24 piksele. Mirë për duar që dridhen dhe për ekrane të vogla.',
					wcag: '2.5.8'
				}
			]
		},
		formular: {
			kopf: 'Formular me mesazh gabimi',
			hinweis: 'Dërgoje formularin bosh ose shkruaj një adresë pa @.',
			titel: 'Buletini',
			label: 'Adresa e emailit',
			platzhalter: 'Email',
			knopf: 'Regjistrohu',
			fehlerLeer: 'Të lutem shkruaj adresën tënde të emailit.',
			fehlerAt: 'Mungon @. Për shembull: name@mail.al',
			fehlerFormat: 'Kjo nuk është një adresë emaili e vlefshme. Për shembull: name@mail.al',
			danke: 'Faleminderit! Ishte vetëm një provë. Nuk dërgojmë asgjë.',
			regeln: [
				{
					id: 'label',
					name: 'Etiketë e dukshme',
					text: 'Teksti ndihmës zhduket kur shkruan. Një etiketë mbetet.',
					wcag: '1.3.1, 3.3.2'
				},
				{
					id: 'text',
					name: 'Gabimi si tekst',
					text: 'Vetëm një kornizë e kuqe nuk mjafton. Jo të gjithë e shohin të kuqen.',
					wcag: '1.4.1, 3.3.1'
				},
				{
					id: 'verknuepft',
					name: 'Gabimi i lidhur me fushën',
					text: 'aria-invalid dhe aria-describedby: lexuesi i ekranit e lexon gabimin te fusha.',
					wcag: '1.3.1, 3.3.1'
				},
				{
					id: 'ansage',
					name: 'Fokusi te gabimi',
					text: 'Pas dërgimit, fokusi kalon te fusha. Përndryshe askush nuk e vë re gabimin.',
					wcag: '3.3.1, 4.1.3'
				},
				{
					id: 'autocomplete',
					name: 'Plotësim automatik',
					text: 'autocomplete="email": shfletuesi mund ta plotësojë vetë adresën.',
					wcag: '1.3.5'
				}
			]
		},
		dialog: {
			kopf: 'Dialog për konfirmim',
			hinweis: 'Hape dialogun me Enter. Pastaj shtyp Tab, Shift + Tab dhe Escape.',
			oeffnen: 'Çregjistrohu nga buletini',
			titel: 'Të çregjistrohesh nga buletini?',
			text: 'Nuk do të marrësh më email nga ne.',
			abbrechen: 'Anulo',
			bestaetigen: 'Po, çregjistrohu',
			erledigt: 'U çregjistrove. Ishte vetëm një provë.',
			abgebrochen: 'Nuk ndodhi asgjë. Je ende i regjistruar.',
			fokusWeg: 'Fokusi humbi. Lexuesit e ekranit shpesh hidhen tani në fillim të faqes.',
			regeln: [
				{
					id: 'rolle',
					name: 'Roli dhe titulli',
					text: 'role="dialog", aria-modal dhe një titull. Kështu të gjithë e dinë që një dritare është hapur.',
					wcag: '1.3.1, 4.1.2'
				},
				{
					id: 'hinein',
					name: 'Fokusi hyn brenda',
					text: 'Përndryshe fokusi mbetet pas dritares.',
					wcag: '2.4.3'
				},
				{
					id: 'falle',
					name: 'Fokusi mbetet brenda',
					text: 'Tab-i lëviz në rreth brenda dritares, jo në faqen pas saj.',
					wcag: '2.4.3'
				},
				{
					id: 'escape',
					name: 'Escape e mbyll',
					text: 'Rruga e shpejtë për të dalë, pa maus.',
					wcag: '2.1.1'
				},
				{
					id: 'zurueck',
					name: 'Fokusi kthehet',
					text: 'Pas mbylljes vazhdon aty ku ishe.',
					wcag: '2.4.3'
				}
			]
		},
		akkordeon: {
			kopf: 'Akordeon me tri pyetje',
			hinweis: 'Hapi pyetjet me klikim, Enter ose hapësirë.',
			titel: 'Pyetje të shpeshta',
			pfeil: 'Shigjetë poshtë',
			eintraege: [
				[
					'Sa zgjat një kontroll?',
					'Zakonisht një javë. Pastaj merr një raport me të gjitha gabimet.'
				],
				['Sa kushton?', 'Varet nga madhësia e faqes. Thjesht na pyet.'],
				[
					'A duhet të jetë faqja ime e aksesueshme?',
					'Në BE po, për shumë dyqane dhe shërbime online, që nga qershori 2025.'
				]
			],
			regeln: [
				{
					id: 'taste',
					name: 'Buton i vërtetë',
					text: 'Koka është një button. Kështu funksionon me Tab, Enter dhe hapësirë.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'zustand',
					name: 'Thuaj gjendjen',
					text: 'aria-expanded thotë “i hapur” ose “i mbyllur”.',
					wcag: '4.1.2'
				},
				{
					id: 'ueberschrift',
					name: 'Brenda një titulli',
					text: 'Lexuesit e ekranit kalojnë nga titulli në titull me tastin H.',
					wcag: '1.3.1, 2.4.6'
				},
				{
					id: 'symbol',
					name: 'Shigjeta e fshehur',
					text: 'aria-hidden te shigjeta. Përndryshe lexuesi i ekranit lexon edhe “shigjetë poshtë”.',
					wcag: '1.1.1'
				},
				{
					id: 'fokus',
					name: 'Fokus i dukshëm',
					text: 'Një kornizë tregon ku është tastiera tani.',
					wcag: '2.4.7'
				}
			]
		}
	},
	screenreader: {
		name: 'Simulatori i lexuesit të ekranit',
		start: 'Nis simulatorin e lexuesit të ekranit',
		beenden: 'Mbyll simulatorin',
		vorhang: 'Ekran i zi',
		vorhangText:
			'Ekrani është i fikur. Kështu e përdorin internetin shumë njerëz të verbër: vetëm me tastierë dhe zë.',
		intro:
			'Simulatori i lexuesit të ekranit u ndez. Ekrani është i zi. Shtyp Tab, H për titujt ose shigjetën poshtë për të lexuar. Escape e mbyll.',
		ende: 'Simulatori i lexuesit të ekranit u fik.',
		tastenTitel: 'Tastet në simulator',
		tasten: [
			['Tab', 'elementi tjetër'],
			['H', 'titull'],
			['D', 'zonë'],
			['K', 'lidhje'],
			['↓ ↑', 'lexo'],
			['Shift', 'prapa'],
			['Ctrl', 'heshtje'],
			['Esc', 'mbyll']
		],
		keineUeberschrift: 'Nuk ka më tituj.',
		keinBereich: 'Nuk ka më zona.',
		keinLink: 'Nuk ka më lidhje.',
		seitenEnde: 'Fundi i faqes.',
		seitenAnfang: 'Fillimi i faqes.',
		keineStimme:
			'Pajisja jote nuk ka dalje zanore. Këtu lexon çfarë do të thoshte një lexues ekrani.',
		erleben: {
			titel: 'Po pa ekran fare?',
			text: 'Simulatori e bën ekranin të zi dhe lexon me zë çfarë thotë një lexues ekrani. Orientohesh vetëm me tastierë dhe me veshë. Me Escape kthehesh kur të duash.',
			mobil: 'Më mirë me një tastierë të vërtetë.'
		}
	},
	schalter: { an: 'po', aus: 'jo' },
	infotipp: { frage: 'Çfarë do të thotë {begriff}?' }
};
