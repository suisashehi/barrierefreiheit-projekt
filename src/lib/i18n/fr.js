// Tous les textes de la page d’accueil en français. Même structure que de.js.
// Le code \u00a0 est une espace insécable avant : ; ? ! (typographie française).

export default {
	meta: {
		titel: 'Punkto | Studio pour un web accessible',
		beschreibung:
			'Punkto est un studio pour un web accessible. Découvrez comment les personnes en situation de handicap voient le web, testez vos contrastes et regardez une page passer de 19 à 100 points.',
		locale: 'fr-FR',
		prozent: ' %',
		zuEins: 'pour 1',
		// Monate selbst, weil nicht jeder Browser alle Sprachen kennt (Chrome hat kein Albanisch)
		monate: [
			'janvier',
			'février',
			'mars',
			'avril',
			'mai',
			'juin',
			'juillet',
			'août',
			'septembre',
			'octobre',
			'novembre',
			'décembre'
		],
		datum: '{t} {m} {j}'
	},
	sprunglinks: {
		label: 'Liens d’évitement',
		inhalt: 'Aller au contenu principal',
		navigation: 'Aller à la navigation',
		kontakt: 'Aller au contact'
	},
	kopf: {
		startseite: 'Punkto, page d’accueil',
		menue: 'Menu',
		hauptmenue: 'Menu principal',
		sprache: 'Langue',
		links: [
			['#reparatur', 'Réparation'],
			['#erleben', 'Vivre'],
			['#kontrast', 'Contraste'],
			['#check', 'Audit'],
			['#studio', 'Studio'],
			['#labor', 'Labo'],
			['#kontakt', 'Contact']
		]
	},
	held: {
		kicker: 'Punkto, le studio pour un web sans obstacles',
		zeilen: [['Le', 'web'], ['est', 'à'], ['tous.']],
		braille: 'le web est à tous.',
		brailleHinweis: 'Au-dessus : la même phrase en braille.',
		textVor:
			'Accessible veut dire : chaque personne peut utiliser un site web. Avec une souris ou un clavier, avec des lunettes ou avec un',
		textNach: '.',
		screenreader: 'lecteur d’écran',
		screenreaderInfo:
			'Un programme qui lit la page à voix haute pour les personnes aveugles. Pour chaque élément, il dit le nom, le rôle et l’état.',
		cta1: 'Voir la réparation',
		cta2: 'Lancer un projet',
		nochmal: 'Revoir la visite au clavier',
		hinweis: 'À vous : appuyez sur la touche Tab.'
	},
	reparatur: {
		titel: 'Une page guérit.',
		vorspann:
			'Cette page de billetterie a 6 erreurs typiques et seulement {n} points sur 100. Faites défiler ou utilisez les boutons sous la fenêtre. À chaque étape, nous corrigeons une erreur.',
		punkte: '{n} points sur 100.',
		urteile: [
			'La page est cassée.',
			'La page va mieux.',
			'La page est presque bonne.',
			'La page est accessible.'
		],
		start: 'Départ : cassée',
		schritt: 'Étape {n} sur 6',
		zurueck: 'Retour',
		weiter: 'Suivant',
		ansageStart: 'Page cassée, {n} points sur 100.',
		ansageSchritt: 'Étape {n} : {titel}. {punkte} points sur 100.',
		vorher: 'Avant',
		nachher: 'Après',
		danach: 'Ensuite : {n} points sur 100.',
		schrittSr: 'Étape {n} :',
		repariert: 'WCAG {wcag} : {titel} corrigé',
		mock: {
			adresse: 'kino-lumi.al/tickets',
			film: 'Train de nuit pour Durrës',
			zeit: 'Aujourd’hui, 20 h 15, salle 1',
			name: 'Votre nom',
			namePlatz: 'Nom',
			nameWert: 'Suisa',
			email: 'E-mail',
			emailWert: 'suisa.mail.al',
			fehler: 'Il manque un @. Par exemple : nom@mail.al',
			knopf: 'Réserver',
			altSchlecht: '« IMG_2041.jpg »',
			altGut: '« Un train traverse une plaine la nuit. »'
		},
		schritte: [
			{
				titel: 'Contraste',
				wcag: '1.4.3',
				punkte: 34,
				vorher: 'Texte gris clair sur blanc. Le contraste n’est que de 1,9 pour 1.',
				nachher: 'Le texte est sombre maintenant : 19 pour 1. Il faut au moins 4,5 pour 1.'
			},
			{
				titel: 'Taille et zoom',
				wcag: '1.4.4, 1.4.10',
				punkte: 48,
				vorher: 'Le texte fait 11 pixels et sa taille est fixe.',
				nachher: 'Le texte est en rem. Il grandit avec le zoom et passe proprement à la ligne.'
			},
			{
				titel: 'Texte alternatif',
				wcag: '1.1.1',
				punkte: 62,
				vorher: 'Pour l’affiche, le lecteur d’écran dit seulement « IMG_2041.jpg ».',
				nachher: 'Maintenant il dit ce qu’on voit : un train qui traverse une plaine la nuit.'
			},
			{
				titel: 'Étiquettes',
				wcag: '1.3.1, 3.3.2',
				punkte: 75,
				vorher: 'Le champ n’a qu’un texte gris d’exemple. Il disparaît quand on écrit.',
				nachher: 'Une vraie étiquette se trouve au-dessus de chaque champ et reste visible.'
			},
			{
				titel: 'Clavier et focus',
				wcag: '2.1.1, 2.4.7',
				punkte: 88,
				vorher: 'Le bouton est un div. On ne peut pas l’atteindre avec la touche Tab.',
				nachher: 'Un vrai bouton. L’anneau jaune montre où l’on se trouve.'
			},
			{
				titel: 'Message d’erreur',
				wcag: '1.4.1, 3.3.1',
				punkte: 100,
				vorher: 'Seul un bord rouge montre l’erreur. Si on voit mal le rouge, on ne remarque rien.',
				nachher: 'Une icône et une phrase disent ce qui ne va pas et comment corriger.'
			}
		]
	},
	warum: {
		titel: 'Pourquoi c’est important.',
		vorspann:
			'L’accessibilité n’est pas un bonus pour quelques personnes. Elle concerne beaucoup de gens, presque tous les sites et, depuis 2025, la loi.',
		wer: {
			titel: 'Pour qui ?',
			text: 'des personnes vivent avec un handicap. Cela fait environ 1,3 milliard, soit 1 sur 6.',
			quelle: 'Source : OMS, 2023',
			faelle: [
				['Permanent :', 'aveugle, sourd, un seul bras'],
				['Temporaire :', 'bras dans le plâtre, après une opération'],
				['Situationnel :', 'bébé dans les bras, soleil sur le téléphone']
			]
		},
		web: {
			titel: 'Le web aujourd’hui',
			text: 'du million de pages d’accueil les plus visitées ont des erreurs détectables.',
			quelle: 'Source : WebAIM Million, 2026'
		},
		gesetz: {
			titel: 'La loi',
			text: 'Depuis ce jour, les boutiques en ligne, les billets électroniques et la banque en ligne doivent être accessibles dans l’UE (Acte européen sur l’accessibilité). En Allemagne la loi s’appelle BFSG, en Autriche BaFG.'
		},
		fehler: {
			titel: 'Les 6 erreurs les plus fréquentes',
			namen: [
				'Contraste trop faible',
				'Images sans texte alternatif',
				'Champs sans étiquette',
				'Liens vides',
				'Boutons vides',
				'Langue non indiquée'
			],
			beschriftung:
				'Part des pages d’accueil avec cette erreur. 96 % de toutes les erreurs trouvées font partie de ces 6 types.',
			tabelle: 'Afficher sous forme de tableau',
			tabellenTitel: 'Les 6 erreurs les plus fréquentes sur les pages d’accueil, WebAIM 2026',
			spalteFehler: 'Erreur',
			spalteSeiten: 'Pages d’accueil',
			hoeren: 'Écouter le graphique',
			hoerenStopp: 'Arrêter l’écoute',
			erkunden: 'Écouter barre par barre',
			wert: '{i} sur {m} : {name}, {wert}',
			hoerenInfo:
				'Un son aigu veut dire : beaucoup de pages d’accueil. On entend ainsi la forme du graphique, sans le voir. C’est ce qu’on appelle la sonification.'
		},
		zitat: {
			titel: 'L’idée du web',
			uebersetzung:
				'En français : la force du web, c’est qu’il est universel. L’accès pour tous, quel que soit le handicap, en fait partie.',
			quelle: 'Tim Berners-Lee, inventeur du World Wide Web'
		}
	},
	erleben: {
		titel: 'Vivez-le vous-même.',
		vorspann:
			'Choisissez un handicap et utilisez la petite page de billetterie. Puis activez l’Accessibility Shield et regardez ce qui change.',
		legende: 'Choisir un handicap',
		loesung: 'Suisa Shehi Accessibility Shield',
		schildKurz: 'Shield activé',
		loesungInfo: 'Le handicap reste. Seule la page s’améliore.',
		ansageArt: 'Simulation : {name}.',
		ansageLoesung: 'Accessibility Shield {an}.',
		an: 'activée',
		aus: 'désactivée',
		wasIst: 'Que se passe-t-il ?',
		wasHilft: 'Qu’est-ce qui aide ?',
		vereinfacht: 'Simulation simplifiée. Chaque personne le vit différemment.',
		bewegungAus:
			'Le mouvement est désactivé. Ici rien ne tremble ni ne saute, c’est seulement décrit.',
		buehne: 'Page d’exemple',
		tunnelHinweis: 'Passez la souris sur la page ou parcourez les éléments avec Tab.',
		arten: [
			{
				id: 'sehen',
				name: 'Basse vision',
				kurz: 'Tout est flou',
				info: 'Beaucoup de personnes voient flou, même avec des lunettes. Un petit texte gris devient illisible.',
				hilft:
					'Un texte plus grand et un contraste fort. Zoom jusqu’à 400 % sans défilement horizontal.',
				wcag: 'WCAG 1.4.3, 1.4.4'
			},
			{
				id: 'protan',
				name: 'Protanopie (rouge)',
				kurz: 'Le rouge paraît sombre, comme du vert',
				info: 'Environ un homme sur cent voit à peine le rouge. Les alertes rouges paraissent sombres, presque vertes ou brunes.',
				hilft: 'Couleur plus mot plus icône. Jamais d’alerte uniquement en rouge.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'farbe',
				name: 'Deutéranopie (vert)',
				kurz: 'Le rouge et le vert se ressemblent',
				info: 'Environ un homme sur douze distingue mal le rouge du vert. Les couleurs d’un feu ne lui disent rien.',
				hilft: 'Couleur plus mot plus icône. L’état est clair même sans couleur.',
				wcag: 'WCAG 1.4.1'
			},
			{
				id: 'blaugelb',
				name: 'Tritanopie (bleu-jaune)',
				kurz: 'Le bleu et le vert se ressemblent',
				info: 'Ce type est rare. Le bleu et le vert sont difficiles à distinguer, l’orange et le rouge se ressemblent.',
				hilft: 'Couleur plus mot plus icône. Jamais la couleur seule.',
				wcag: 'WCAG 1.4.1, 1.4.11'
			},
			{
				id: 'tunnel',
				name: 'Vision tubulaire (glaucome)',
				kurz: 'Seul le centre est visible',
				info: 'Avec un glaucome, on ne voit qu’un petit cercle. Ce qui est au bord passe inaperçu.',
				hilft:
					'Tout ce qui est important reste groupé, dans un ordre clair. Rien d’important au bord.',
				wcag: 'WCAG 1.3.2, 2.4.3'
			},
			{
				id: 'makula',
				name: 'Dégénérescence maculaire',
				kurz: 'Le centre manque',
				info: 'Cette maladie devient plus fréquente avec l’âge. Juste là où l’on regarde, il y a une tache sombre et floue. Lire devient très difficile.',
				hilft:
					'Grand texte, contraste fort, zoom sans défilement horizontal. La lecture à voix haute et un ordre clair aident beaucoup.',
				wcag: 'WCAG 1.4.4, 1.4.10'
			},
			{
				id: 'legasthenie',
				name: 'Dyslexie',
				kurz: 'Les lettres sautent',
				info: 'Les personnes dyslexiques lisent plus lentement. Les lignes serrées et les mots longs rendent la lecture plus difficile.',
				hilft:
					'Phrases courtes, plus d’espace, texte aligné à gauche, lettres faciles à distinguer.',
				wcag: 'WCAG 1.4.8, 1.4.12'
			},
			{
				id: 'zittern',
				name: 'Tremblements',
				kurz: 'La main tremble',
				info: 'Avec la maladie de Parkinson ou après un AVC, il est difficile de toucher de petites cibles.',
				hilft:
					'De grandes cibles bien espacées, au moins 24 pixels. Et tout fonctionne au clavier.',
				wcag: 'WCAG 2.5.8, 2.1.1'
			}
		],
		demo: {
			titel: 'Train de nuit pour Durrës',
			text: 'Un train roule dans la nuit. Deux inconnus parlent de leur vie jusqu’au matin.',
			heute: 'Aujourd’hui',
			zeiten: [
				['17 h 30', 'frei'],
				['20 h 15', 'voll'],
				['22 h 00', 'aus']
			],
			status: { frei: 'libre', voll: 'presque complet', aus: 'complet' },
			legende: 'Vert veut dire libre, orange presque complet, rouge complet.',
			email: 'E-mail',
			buchen: 'Réserver',
			abbrechen: 'Annuler',
			aufgabe: 'Mission : cliquez 3 fois sur « Réserver ».',
			treffer: 'Réussis',
			daneben: 'Ratés',
			geschafft: 'Bravo ! 3 réussis.',
			tastatur: 'Au clavier, on réussit toujours : Tab, puis Entrée.',
			nochmal: 'Recommencer',
			textSchwer:
				'Dans cette adaptation littéraire exceptionnellement atmosphérique, deux voyageurs parfaitement inconnus l’un de l’autre se rencontrent lors d’un trajet ferroviaire nocturne et se dévoilent mutuellement leurs histoires de vie jusqu’à l’aube.',
			gebucht: 'Réservé ! C’est un exemple, pas un vrai billet.',
			abgebrochen: 'Rien n’a été réservé.'
		}
	},
	kontrast: {
		titel: 'Testeur de contraste.',
		vorspann:
			'Testez vos propres couleurs. Le testeur calcule comme les WCAG et vous dit tout de suite si votre texte se lit bien.',
		textfarbe: 'Couleur du texte',
		hintergrund: 'Arrière-plan',
		hexHinweis: 'Code hexadécimal, par exemple #F2C14E',
		waehler: 'Choisir une couleur',
		tauschen: 'Inverser les couleurs',
		beispiele: 'Exemples',
		presets: [
			['Gris sur blanc', '#9A9AA8', '#FFFFFF'],
			['Jaune sur bleu', '#FFE500', '#2323E6'],
			['Blanc sur orange', '#FFFFFF', '#F28C28'],
			['Encre sur papier', '#0C0A09', '#FAFAF9']
		],
		ergebnis: 'Résultat',
		stufen: [
			['aa', 'AA, texte normal', 4.5],
			['aaGross', 'AA, grand texte', 3],
			['aaa', 'AAA, texte normal', 7],
			['aaaGross', 'AAA, grand texte', 4.5],
			['ui', 'Composants et graphiques', 3]
		],
		bestanden: 'réussi',
		nicht: 'échoué',
		vorschau: 'Aperçu',
		normal: 'Voici un texte normal. Il doit être facile à lire.',
		gross: 'Grand texte, 24 pixels',
		taste: 'Bouton',
		vorschlagTitel: 'Suggestion',
		vorschlag: 'Cette couleur de texte réussit {stufe} : {farbe}, {wert} pour 1.',
		uebernehmen: 'Appliquer',
		allesGut: 'Tout est réussi. Vous pouvez utiliser ces couleurs partout.',
		ungueltig: 'Saisissez un code hexadécimal de 6 caractères, par exemple #1A2B3C.',
		ansage: 'Contraste {wert} pour 1. {aa}, {aaa}.',
		aaBestanden: 'AA réussi',
		aaNicht: 'AA échoué',
		aaaBestanden: 'AAA réussi',
		aaaNicht: 'AAA échoué',
		uebernommen: 'Suggestion appliquée.'
	},
	prinzipien: {
		titel: 'Quatre principes.',
		vorspann:
			'Les WCAG sont les règles de l’accessibilité du web. Elles reposent sur quatre piliers. Astuce : ces onglets fonctionnent aussi avec les flèches.',
		tablist: 'Principes des WCAG',
		tabs: [
			['wahrnehmbar', 'P', 'Perceptible'],
			['bedienbar', 'U', 'Utilisable'],
			['verstaendlich', 'C', 'Compréhensible'],
			['robust', 'R', 'Robuste']
		],
		wahrnehmbar: {
			titel: 'Tout le monde peut voir ou entendre le contenu',
			text: 'Les images ont besoin d’un texte alternatif, les vidéos de sous-titres. Le texte a besoin d’assez de contraste : au moins 4,5 pour 1, et même 7 pour 1 pour le niveau AAA.',
			link: 'Vers le testeur de contraste'
		},
		bedienbar: {
			titel: 'Tout fonctionne sans souris',
			text: 'Beaucoup de personnes utilisent seulement le clavier. Chaque site doit comprendre ces touches :',
			tasten: [
				[['Tab'], 'vers l’élément suivant'],
				[['Maj', 'Tab'], 'retour'],
				[['Entrée'], 'ouvrir un lien, appuyer sur un bouton'],
				[['Espace'], 'appuyer sur un bouton, cocher une case'],
				[['←', '→'], 'se déplacer dans les onglets, listes et curseurs'],
				[['Échap'], 'fermer les fenêtres et les menus']
			]
		},
		verstaendlich: {
			titel: 'Langage clair, erreurs claires',
			text: 'Les phrases courtes aident tout le monde. Voici le même message, difficile et facile :',
			schwer: 'Difficile',
			leicht: 'Facile',
			schwerText:
				'L’exercice de la faculté d’annulation est subordonné au respect des délais prévus à l’article 4.2 des conditions générales.',
			leichtText:
				'Vous pouvez annuler votre billet jusqu’à 1 heure avant le film. Vous êtes remboursé.'
		},
		robust: {
			titel: 'Un code propre pour tous les programmes',
			text: 'Les lecteurs d’écran lisent le code, pas le design. Un vrai bouton apporte tout avec lui.',
			falsch: 'Faux',
			richtig: 'Juste',
			wort: 'Suivant',
			falschText: 'Souris seulement. Le lecteur d’écran dit juste « Suivant ».',
			richtigText: 'Tab, Entrée et Espace marchent. On entend « Suivant, bouton ».'
		}
	},
	check: {
		titel: 'Votre site est-il accessible ?',
		vorspann:
			'Cochez ce que votre site sait déjà faire. Le score se met à jour tout de suite. En dessous, testez cette page ou votre propre code automatiquement.',
		listeTitel: 'Checklist',
		wieTesten: 'Comment le tester',
		punkte: [
			[
				'wahrnehmbar',
				'Chaque image a un texte alternatif adapté ou alt="".',
				'Parcourez chaque image avec un lecteur d’écran. Entendez-vous l’essentiel ?',
				'1.1.1'
			],
			[
				'wahrnehmbar',
				'Les vidéos ont des sous-titres, l’audio a une transcription.',
				'Coupez le son. Comprenez-vous quand même tout ?',
				'1.2.2'
			],
			[
				'wahrnehmbar',
				'Le texte a un contraste d’au moins 4,5 pour 1.',
				'Testez vos couleurs avec le testeur de contraste de cette page.',
				'1.4.3'
			],
			[
				'wahrnehmbar',
				'Les informations ne passent pas que par la couleur.',
				'Choisissez « Sans couleurs » dans le cockpit. Tout est-il encore clair ?',
				'1.4.1'
			],
			[
				'bedienbar',
				'Tout fonctionne au clavier.',
				'Posez la souris. Allez-vous partout avec Tab, Entrée et Échap ?',
				'2.1.1'
			],
			[
				'bedienbar',
				'Le focus est toujours bien visible.',
				'Appuyez plusieurs fois sur Tab. Voyez-vous toujours où vous êtes ?',
				'2.4.7'
			],
			[
				'bedienbar',
				'Il y a un lien d’évitement vers le contenu.',
				'Chargez la page et appuyez une fois sur Tab. « Aller au contenu » arrive-t-il en premier ?',
				'2.4.1'
			],
			[
				'bedienbar',
				'Rien ne clignote, le mouvement peut être arrêté.',
				'Activez « Réduire les animations » dans le système. Tout s’arrête-t-il ?',
				'2.2.2, 2.3.1'
			],
			[
				'verstaendlich',
				'La langue de la page est indiquée.',
				'Regardez le code : l’élément <html> a-t-il un attribut lang ?',
				'3.1.1'
			],
			[
				'verstaendlich',
				'Chaque champ de formulaire a une étiquette visible.',
				'Remplissez le formulaire. Savez-vous quoi écrire dans chaque champ ?',
				'3.3.2'
			],
			[
				'verstaendlich',
				'Les erreurs sont expliquées par écrit.',
				'Envoyez le formulaire vide. Dit-il ce qui ne va pas et comment corriger ?',
				'3.3.1'
			],
			[
				'robust',
				'Les boutons et les liens ont un nom clair.',
				'Écoutez la liste des liens dans un lecteur d’écran. Chaque lien se comprend-il seul ?',
				'2.4.4, 4.1.2'
			],
			[
				'robust',
				'Testé avec un vrai lecteur d’écran.',
				'Testez avec NVDA (Windows) ou VoiceOver (Mac et iPhone).',
				'4.1.2'
			]
		],
		score: 'Score',
		vonHundert: 'sur 100',
		erfuellt: '{n} sur {gesamt} faits',
		stufen: ['Encore beaucoup d’obstacles', 'En bonne voie', 'Presque parfait', 'Exemplaire'],
		ansage: 'Score {n} sur 100. {stufe}.',
		leeren: 'Vider la checklist',
		autoTitel: 'Test rapide automatique',
		autoText:
			'Vérifie 10 règles qu’un programme peut détecter. Tout le reste, seule une personne peut le vérifier.',
		dieseSeite: 'Tester cette page',
		eigenerCode: 'Tester votre propre code HTML',
		codeLabel: 'Votre code HTML',
		codeHinweis:
			'Collez le code d’une page. Il est vérifié uniquement dans votre navigateur et n’est jamais envoyé.',
		beispiel: 'Insérer un exemple avec des erreurs',
		beispielCode:
			'<html>\n<head><title></title></head>\n<body>\n  <div class="logo"><img src="logo.png"></div>\n  <h3>Bienvenue</h3>\n  <input placeholder="E-mail">\n  <button><svg viewBox="0 0 24 24"></svg></button>\n  <a href="/plus"></a>\n</body>\n</html>',
		codePruefen: 'Vérifier le code',
		codeLeer: 'Collez d’abord du code HTML.',
		ergebnisSeite: 'Résultat pour cette page',
		ergebnisCode: 'Résultat pour votre code',
		bestanden: '{n} règles réussies sur {gesamt}',
		ansageAuto: 'Test rapide terminé : {n} règles réussies sur {gesamt}.',
		stellen: '{n} endroits',
		stelle: '1 endroit',
		ok: 'réussi',
		nichtOk: 'échoué',
		regeln: [
			['titel', 'La page a un titre'],
			['lang', 'La langue est indiquée'],
			['h1', 'Exactement un titre principal (h1)'],
			['ebenen', 'Aucun niveau de titre sauté'],
			['alt', 'Les images ont un texte alternatif'],
			['tasten', 'Les boutons ont un nom'],
			['links', 'Les liens ont un nom'],
			['labels', 'Les champs ont une étiquette'],
			['sprung', 'Il y a un lien d’évitement'],
			['bereiche', 'Zones header, nav, main et footer']
		],
		grenze:
			'Les tests automatiques ne trouvent qu’une partie des problèmes. Testez toujours aussi au clavier et au lecteur d’écran.'
	},
	erklaerung: {
		titel: 'Déclaration d’accessibilité',
		text: 'Votre vérification devient un brouillon. Tout ce que vous n’avez pas encore coché y figure comme lacune connue. Avec l’acte européen sur l’accessibilité, beaucoup de boutiques et de services en ligne doivent publier une telle déclaration.',
		hinweis: 'Un brouillon, pas un conseil juridique. Faites-le vérifier avant de le publier.',
		name: 'Nom du site',
		url: 'Adresse',
		urlHinweis: 'Par exemple https://shop.beispiel.al',
		email: 'E-mail pour les retours',
		stand: 'Dans quelle mesure le site respecte-t-il les WCAG 2.2 AA ?',
		standInfo: 'Proposition d’après votre score : {n} sur 100.',
		stati: ['Totalement', 'Partiellement', 'Pas encore'],
		methode: 'Comment le site a-t-il été évalué ?',
		methoden: ['Auto-évaluation', 'Évaluation par des spécialistes'],
		vorschau: 'Aperçu',
		kopieren: 'Copier le texte',
		kopiert: 'La déclaration est copiée.',
		speichern: 'Enregistrer en fichier texte',
		datei: 'declaration-accessibilite.txt',
		gespeichert: 'Le fichier est enregistré.',
		vorlage: {
			titel: 'Déclaration d’accessibilité',
			einleitung:
				'{name} doit pouvoir être utilisé par tout le monde : à la souris, au clavier, avec un lecteur d’écran ou un agrandissement. La base : les WCAG 2.2 (niveau AA), la norme EN 301 549 et l’acte européen sur l’accessibilité (EAA).',
			standTitel: 'État de conformité',
			stand: [
				'Ce site respecte totalement les WCAG 2.2 AA.',
				'Ce site respecte partiellement les WCAG 2.2 AA.',
				'Ce site ne respecte pas encore les WCAG 2.2 AA.'
			],
			lueckenTitel: 'Lacunes connues',
			keineLuecken: 'Nous ne connaissons aucune lacune pour le moment.',
			lueckenText: 'Ces points ne sont pas encore résolus. Nous y travaillons :',
			pruefungTitel: 'Comment nous avons évalué',
			pruefung: '{methode} le {datum}.',
			kontaktTitel: 'Retours et contact',
			kontakt:
				'Quelque chose ne fonctionne pas pour vous ? Écrivez-nous à {email}. Nous répondons au plus vite et vous aidons par un autre moyen.',
			kontaktOhne:
				'Quelque chose ne fonctionne pas pour vous ? Écrivez-nous via notre formulaire de contact. Nous répondons au plus vite et vous aidons par un autre moyen.',
			durchsetzungTitel: 'Si aucune solution n’arrive',
			durchsetzung:
				'Si vous ne recevez pas de réponse satisfaisante, vous pouvez vous adresser à l’autorité de surveillance du marché compétente.',
			standardName: 'Ce site'
		}
	},
	studio: {
		titel: 'Le studio.',
		vorspann:
			'Punkto crée des sites que tout le monde peut utiliser. Avec une souris, un clavier, la voix ou un lecteur d’écran.',
		name: {
			titel: 'Pourquoi Punkto ?',
			text: 'Punkto vient de « Punkt », le point en allemand. En braille, six points forment une lettre. Avec le focus, un point montre où l’on se trouve. De petits points font un web pour tous.'
		},
		mission: {
			titel: 'Notre mission',
			text: 'L’accessibilité dès la première esquisse. Sans surcouche, sans excuses. Beau et utilisable vont ensemble.'
		},
		arbeit: {
			titel: 'Notre méthode',
			schritte: [
				['Tester', 'Au clavier, au lecteur d’écran et avec des personnes handicapées.'],
				['Concevoir', 'Contraste, langage clair et grandes cibles dès le début.'],
				['Construire', 'HTML sémantique d’abord, ARIA seulement si nécessaire.'],
				['Accompagner', 'Formations et une déclaration d’accessibilité honnête.']
			]
		},
		werte: {
			titel: 'Ce qui compte pour nous',
			liste: [
				['Rien sur nous sans nous.', 'Nous testons avec les personnes pour qui nous créons.'],
				['Honnête plutôt que parfait.', 'Nous disons ce qui manque encore.'],
				['Beau et accessible.', 'Ce n’est pas une contradiction.']
			]
		},
		team: {
			titel: 'Qui est derrière',
			text: 'Idée, marque, design, code et textes : {autor}.'
		},
		anfragen: 'Lancer un projet'
	},
	labor: {
		titel: 'Un cinéma, deux versions.',
		vorspann:
			'Notre labo en direct est un cinéma fictif, notre client d’exemple. La version avant a des erreurs typiques, la version après est accessible. En bas de chaque page, une barre jaune propose un rapport, un lecteur d’écran et un rideau d’écran.',
		sprachHinweis:
			'Les pages du labo sont en allemand. Elles montrent le site d’un cinéma allemand.',
		punkte: 'points sur 100',
		oeffnen: 'Ouvrir la version {titel}',
		versionen: [
			{
				pfad: '/vorher',
				titel: 'Avant',
				punkte: 19,
				text: 'Beaucoup de sites sont faits ainsi : beaux, mais seulement à la souris. Et 6 pièges (dark patterns) à la caisse.',
				warnung:
					'Attention : cette page contient exprès un texte défilant et un champ qui clignote une fois par seconde. Avec « Animations désactivées » dans le cockpit, tout s’arrête.',
				bild: '/vergleich/tastatur-vorher.webp',
				alt: 'Aperçu de la version avant, avec en rouge les éléments qui ne marchent qu’à la souris.'
			},
			{
				pfad: '/nachher',
				titel: 'Après',
				punkte: 100,
				text: 'Le même design, mais accessible selon les WCAG 2.2 AA. On peut réserver au clavier et au lecteur d’écran.',
				warnung: '',
				bild: '/vergleich/tastatur-nachher.webp',
				alt: 'Aperçu de la version après, avec le parcours au clavier à travers tous les films.'
			}
		],
		vergleichTitel: 'Comparer avec le curseur',
		vergleich: {
			legende: 'Que voulez-vous comparer ?',
			vorher: 'Avant',
			nachher: 'Après',
			regler: 'Comparer avant et après',
			wert: '{n} pour cent de la version avant visibles'
		},
		vergleiche: [
			{
				id: 'sehen',
				titel: 'Avec deutéranopie',
				altVorher:
					'Avant, avec deutéranopie : tous les sièges ont presque la même couleur. On ne voit pas lesquels sont libres.',
				altNachher:
					'Après, avec deutéranopie : les sièges pris ont des rayures et une croix. Les sièges libres sont vides, les places pour fauteuil ont une icône.',
				text: 'Environ un homme sur douze a du mal à distinguer le rouge et le vert. Avant, seule la couleur montre si une place est libre. Après, la forme et le motif le montrent.'
			},
			{
				id: 'tastatur',
				titel: 'Au clavier',
				altVorher:
					'Avant : des cadres rouges montrent tout ce qui ne marche qu’à la souris. On n’atteint pas les films et les horaires avec Tab.',
				altNachher:
					'Après : un chemin jaune numéroté mène avec la touche Tab à travers tous les films et horaires.',
				text: 'Beaucoup de personnes n’utilisent pas de souris. Avant, les films leur sont inaccessibles. Après, la touche Tab mène partout.'
			},
			{
				id: 'screenreader',
				titel: 'Au lecteur d’écran',
				altVorher:
					'Avant, au lecteur d’écran : le logo s’appelle logo-lumi.svg et le panneau lumineux est lu lettre par lettre.',
				altNachher:
					'Après, au lecteur d’écran : une liste claire avec bannière, navigation, liens et titres.',
				text: 'Un lecteur d’écran ne voit pas le design. Avant, on entend des noms de fichiers et des lettres isolées. Après, une structure claire.'
			}
		]
	},
	hoeren: {
		titel: 'Écoutez.',
		vorspann:
			'Voici à peu près comment sonne un lecteur d’écran sur la page après. Pour chaque élément, il dit le nom, le rôle et l’état. La voix vient directement de votre navigateur.',
		abspielen: 'Écouter',
		anhalten: 'Arrêter',
		leer: 'Les sous-titres apparaissent ici.',
		transkript: 'Transcription',
		zeilen: [
			'Kino Lumi : programme et billets. Page web.',
			'Aller au contenu, lien.',
			'Menu principal, navigation, liste, 4 éléments.',
			'Cette semaine au Kino Lumi, titre de niveau 1.',
			'Train de nuit pour Durrës à 20 h 15, bouton, sélectionné.',
			'Rangée C, place 5, bouton, non sélectionné.',
			'Place C5 choisie. 1 place, 8 euros.'
		]
	},
	stimme: {
		eingebaut: 'Voix : eSpeak NG, intégrée à la page (comme dans le lecteur d’écran NVDA)',
		name: 'Voix : {name}',
		fehltTitel: 'Cet appareil n’a pas de voix pour cette langue.',
		fehltText:
			'Le texte peut donc sonner faux. Sous Windows, ajoutez une langue avec synthèse vocale dans Paramètres > Heure et langue. Sur Mac, choisissez une voix dans Réglages Système > Accessibilité > Contenu énoncé. Ou utilisez Microsoft Edge, qui a déjà beaucoup de voix.',
		keine: 'Votre navigateur ne peut pas lire à voix haute. Lisez simplement la transcription.'
	},
	fragen: {
		titel: 'Questions critiques.',
		vorspann: 'Ces questions reviennent presque toujours. Voici des réponses courtes et honnêtes.',
		oeffnen: 'Vers l’autotest',
		liste: [
			[
				'Un plugin qui fait tout automatiquement ne suffit-il pas ?',
				'Non. Ces « surcouches » ne corrigent pas le code. En 2025, l’agence américaine FTC a obligé l’entreprise accessiBe à payer 1 million de dollars, parce qu’elle promettait exactement cela.'
			],
			[
				'Lighthouse donne 100 points. Avons-nous fini ?',
				'Non. Les tests automatiques ne trouvent qu’une partie des erreurs. Seule une personne peut vérifier si un texte alternatif a du sens. Testez toujours au clavier et au lecteur d’écran.'
			],
			[
				'L’accessibilité, c’est seulement pour les personnes aveugles ?',
				'Non. Elle aide les personnes malvoyantes, sourdes, avec des tremblements ou un TDAH, les personnes âgées et tous ceux qui n’ont qu’une main libre.'
			],
			[
				'Est-ce que ça ne demande pas beaucoup plus de travail ?',
				'Presque pas au début. Un vrai <button> est même moins de code qu’un <div> avec une logique clavier faite maison. Cela coûte cher seulement si on reconstruit tout plus tard.'
			],
			[
				'L’accessibilité rend-elle le design ennuyeux ?',
				'Non. Cette page a des couleurs fortes, une typographie énorme et des animations. Tout respecte « réduire les animations » et fonctionne au clavier et au lecteur d’écran.'
			]
		]
	},
	glossar: {
		titel: 'Glossaire.',
		vorspann: 'Les mots difficiles, expliqués simplement.',
		begriffe: [
			['WCAG', 'Les règles de l’accessibilité du web, par le W3C. La version actuelle est la 2.2.'],
			[
				'Lecteur d’écran',
				'Un programme qui lit la page à voix haute. Par exemple NVDA, JAWS ou VoiceOver.'
			],
			['Texte alternatif', 'Un court texte qui décrit une image. Le lecteur d’écran le lit.'],
			['Contraste', 'La différence de luminosité entre le texte et l’arrière-plan.'],
			['Focus', 'L’élément qui reçoit le clavier en ce moment. On le voit à son cadre.'],
			[
				'ARIA',
				'Des attributs en plus qui expliquent davantage au lecteur d’écran. D’abord HTML, ensuite ARIA.'
			],
			[
				'Repère (landmark)',
				'Une zone de la page comme header, nav, main ou footer. On peut y aller directement.'
			],
			[
				'EAA, BFSG, BaFG',
				'La loi européenne et ses versions en Allemagne et en Autriche. Elles s’appliquent depuis le 28 juin 2025.'
			]
		]
	},
	kontakt: {
		titel: 'Parlons-en.',
		vorspann:
			'Vous préparez un site, une boutique ou une appli ? Parlez-nous-en. Nous vous montrons comment il fonctionne pour tout le monde.',
		anfragen: 'Lancer un projet',
		punkte: [
			['Mini-audit gratuit', 'Nous testons une page au clavier et au lecteur d’écran.'],
			['Langage clair', 'Pas de jargon sans explication.'],
			['Réponse honnête', 'Même si la réponse est « pas encore ».']
		],
		demo: 'Remarque : le formulaire est un aperçu et n’envoie encore rien.'
	},
	anfrage: {
		titel: 'Lancer un projet',
		intro:
			'Les champs marqués « obligatoire » doivent être remplis. Nous montrons les erreurs tout de suite.',
		pflicht: 'obligatoire',
		optional: 'facultatif',
		schliessen: 'Fermer la demande',
		name: 'Nom',
		nameLeer: 'Saisissez votre nom.',
		email: 'E-mail',
		emailHinweis: 'Par exemple nom@entreprise.fr',
		emailLeer: 'Saisissez votre adresse e-mail.',
		emailFalsch: 'L’adresse e-mail a besoin d’un @ et d’un point, par exemple nom@entreprise.fr.',
		firma: 'Entreprise ou organisation',
		art: 'De quoi s’agit-il ?',
		arten: ['Audit', 'Refonte d’un site', 'Nouveau site', 'Formation'],
		artLeer: 'Choisissez de quoi il s’agit.',
		zeit: 'Quand voulez-vous commencer ?',
		zeiten: ['Dès que possible', 'Dans 1 à 3 mois', 'Plus tard'],
		nachricht: 'Message',
		nachrichtHinweis: 'Au moins 20 caractères.',
		nachrichtLeer: 'Dites-nous brièvement de quoi il s’agit.',
		nachrichtKurz: 'Le message est trop court. Encore {n} caractères.',
		zeichen: 'Encore {n} caractères sur {max}',
		zeichenAnsage: 'Encore {n} caractères.',
		zustimmung: 'J’accepte que Punkto utilise mes données pour me répondre.',
		zustimmungLeer: 'Veuillez accepter pour que nous puissions répondre.',
		senden: 'Envoyer la demande',
		abbrechen: 'Annuler',
		fehlerTitel1: 'Veuillez vérifier 1 champ :',
		fehlerTitel: 'Veuillez vérifier {n} champs :',
		ansageFehler: 'La demande contient {n} erreurs. La liste se trouve en haut du formulaire.',
		danke: 'Merci, {name} !',
		dankeText:
			'Toutes les informations sont complètes. Remarque : le formulaire est un aperçu, rien n’a été envoyé.',
		fertig: 'Fermer'
	},
	fuss: {
		erklaerungTitel: 'Déclaration d’accessibilité',
		erklaerung:
			'Cette page vise le niveau AA des WCAG 2.2, et souvent aussi AAA. Testée au clavier, avec un zoom jusqu’à 400 %, les thèmes de contraste de Windows, axe-core et notre propre rapport. Un test avec de vrais utilisateurs de lecteurs d’écran reste à faire. Quelque chose ne marche pas ?',
		erklaerungLink: 'Écrivez-nous',
		projektTitel: 'Projet',
		vorher: 'Version avant (en allemand)',
		nachher: 'Version après (en allemand)',
		quellenTitel: 'Sources',
		marke: 'Studio pour un web accessible',
		credits:
			'Design et code : {autor}, {datum}. Construit avec SvelteKit, Svelte 5 et Tailwind CSS. Polices : Syne, Plus Jakarta Sans et JetBrains Mono. Police lisible : Atkinson Hyperlegible du Braille Institute.'
	},
	cockpit: {
		taste: 'Accessibilité',
		titel: 'Adapter la page',
		untertitel: 'Effet immédiat, enregistré sur cet appareil.',
		schliessen: 'Fermer le cockpit',
		ansicht: 'Affichage',
		farbschema: 'Thème',
		schemata: ['Système', 'Clair', 'Sombre'],
		schrift: 'Taille du texte',
		zeilen: 'Interligne',
		zeilenArten: ['Normal', 'Large', 'Très large'],
		kontrast: ['Contraste élevé', 'Noir, blanc et jaune. Au moins 7 pour 1.'],
		abstand: ['Plus d’espacement', 'Lettres et mots plus espacés.'],
		leseschrift: [
			'Police lisible',
			'Atkinson Hyperlegible du Braille Institute : chaque caractère est différent, même I, l et 1.'
		],
		legasthenie: [
			'Police pour dyslexie',
			'OpenDyslexic : le bas des lettres est plus lourd. Cela aide certaines personnes.'
		],
		bewegungTitel: 'Mouvement et focus',
		animationen: ['Animations', 'Désactivées : plus rien ne bouge, même au défilement.'],
		fokusmodus: [
			'Mode concentration',
			'Moins de distractions : pas de décor, seule la section du milieu est claire.'
		],
		hervorheben: ['Mettre en valeur focus et liens', 'Cadre très épais, tous les liens soulignés.'],
		lesenTitel: 'Aides à la lecture',
		vorlesen: 'Lire à voix haute à partir d’ici',
		vorlesenInfo:
			'Lit à partir de ce que vous voyez maintenant. Astuce : sélectionnez d’abord un texte, il ne lira que celui-ci.',
		vorlesenKein: 'Votre navigateur ne peut pas lire à voix haute.',
		stimme: 'Voix et accent',
		stimmeAuto: 'Automatique (meilleure voix)',
		stimmeEspeak: 'eSpeak NG (intégrée à la page)',
		tempo: 'Vitesse de lecture',
		probe: 'Écouter un essai',
		probeText: 'Bonjour ! Voici ma voix quand je lis à voix haute.',
		ansageStimme: 'Voix : {name}.',
		lineal: ['Règle de lecture', 'Une bande claire suit la souris, le reste devient plus sombre.'],
		farbeTitel: 'Essayer la vision des couleurs',
		farbeInfo: 'Montre toute la page comme la voient les personnes daltoniennes.',
		farbsichten: ['Normal', 'Protanopie', 'Deutéranopie', 'Tritanopie', 'Sans couleurs'],
		pruefenTitel: 'Outils de test',
		visualizer: [
			'Visualiseur de lecteur d’écran',
			'Pendant que vous appuyez sur Tab, il montre ce que dit un lecteur d’écran et dessine votre parcours.'
		],
		alttexte: [
			'Afficher les textes alternatifs',
			'Écrit le texte alternatif à côté de chaque image. Les images décoratives et les textes manquants sont signalés.'
		],
		befehle: 'Ouvrir les commandes',
		tastaturTitel: 'Clavier',
		kuerzel: ['Raccourcis clavier', 'Par exemple B pour ce cockpit, V pour lire à voix haute.'],
		alleKuerzel: 'Voir tous les raccourcis',
		zuruecksetzen: 'Tout réinitialiser',
		an: '{name} activé.',
		aus: '{name} désactivé.',
		ansageSchema: 'Thème {name}.',
		ansageSchrift: 'Taille du texte {n} pour cent.',
		ansageZeilen: 'Interligne {name}.',
		ansageFarbe: 'Vision des couleurs : {name}.',
		ansageReset: 'Tous les réglages sont réinitialisés.',
		ansageTempo: 'Vitesse de lecture {n}.',
		profileTitel: 'Profils rapides',
		profileInfo: 'Un clic active plusieurs aides à la fois. Un autre clic les désactive.',
		profile: [
			{
				id: 'sehen',
				name: 'Voir',
				text: 'Texte 130 %, police lisible, contraste élevé, focus fort'
			},
			{ id: 'lesen', name: 'Lire', text: 'Police dyslexie, plus d’espace, règle de lecture' },
			{ id: 'ruhe', name: 'Calme', text: 'Mode focus, pas d’animations' },
			{ id: 'tastatur', name: 'Clavier', text: 'Focus fort, raccourcis, parcours Tab visible' }
		],
		ansageProfilAn: 'Profil {name} activé : {text}.',
		ansageProfilAus: 'Profil {name} désactivé.',
		screenreader: [
			'Lancer le simulateur de lecteur d’écran',
			'Écran noir, seulement clavier et voix. Touche R.'
		]
	},
	kuerzel: {
		strg: 'Ctrl',
		titel: 'Raccourcis clavier',
		schliessen: 'Fermer les raccourcis clavier',
		benutzen: ['Utiliser les raccourcis', 'Désactivez-les si vous utilisez la commande vocale.'],
		aufSeite: 'Sur cette page',
		feld: 'Pas pendant que vous écrivez dans un champ.',
		liste: [
			['?', 'Ouvrir ce résumé'],
			['B', 'Adapter l’accessibilité (cockpit)'],
			['V', 'Lire à partir d’ici, encore une fois : pause'],
			['L', 'Règle de lecture activée ou non'],
			['F', 'Mode concentration activé ou non'],
			['S', 'Visualiseur de lecteur d’écran activé ou non'],
			['T', 'Textes alternatifs activés ou non'],
			['R', 'Simulateur de lecteur d’écran activé ou non'],
			['Ctrl K', 'Ouvrir les commandes (sur Mac : Cmd K)'],
			['D', 'Clair ou sombre'],
			['K', 'Contraste élevé activé ou non'],
			['A', 'Animations activées ou non'],
			['+', 'Texte plus grand'],
			['-', 'Texte plus petit']
		],
		ueberall: 'Partout sur le web',
		allgemein: [
			['Tab', 'Vers le lien ou le champ suivant'],
			['Maj + Tab', 'Un pas en arrière'],
			['Entrée', 'Ouvrir un lien, appuyer sur un bouton'],
			['Espace', 'Interrupteurs et cases à cocher'],
			['Flèches', 'Onglets, choix, curseurs, plan de salle'],
			['Échap', 'Fermer un menu, un dialogue ou la lecture']
		],
		ansage: 'Raccourcis clavier {an}.',
		an: 'activés',
		aus: 'désactivés'
	},
	visualizer: {
		region: 'Visualiseur de lecteur d’écran',
		sagt: 'Un lecteur d’écran dit :',
		rolle: 'Rôle',
		name: 'Nom',
		zustand: 'État',
		ohneName: 'sans nom',
		keinZustand: 'aucun',
		schritt: 'Étape Tab {n}',
		start:
			'Appuyez sur Tab. Ici s’affiche ce que lit un lecteur d’écran. Le chemin jaune montre votre parcours.',
		leeren: 'Effacer le chemin',
		aus: 'Désactiver',
		ebene: 'titre de niveau {n}',
		rollen: {
			link: 'lien',
			button: 'bouton',
			textbox: 'zone de texte',
			checkbox: 'case à cocher',
			radio: 'bouton radio',
			combobox: 'liste déroulante',
			slider: 'curseur',
			switch: 'interrupteur',
			img: 'image',
			navigation: 'navigation',
			main: 'principal',
			banner: 'bannière',
			contentinfo: 'informations',
			region: 'région',
			form: 'formulaire',
			search: 'recherche',
			list: 'liste',
			listbox: 'zone de liste',
			option: 'option',
			group: 'groupe',
			dialog: 'dialogue',
			tab: 'onglet',
			tablist: 'liste d’onglets',
			tabpanel: 'panneau d’onglet',
			menuitem: 'élément de menu'
		},
		zustaende: {
			markiert: 'coché',
			nichtMarkiert: 'non coché',
			ausgewaehlt: 'sélectionné',
			nichtAusgewaehlt: 'non sélectionné',
			an: 'activé',
			aus: 'désactivé',
			erweitert: 'développé',
			reduziert: 'réduit',
			aktuell: 'actuel',
			abgeblendet: 'indisponible',
			erforderlich: 'obligatoire',
			ungueltig: 'saisie invalide',
			gedrueckt: 'enfoncé',
			nichtGedrueckt: 'non enfoncé'
		}
	},
	alttext: {
		fehlt: 'Pas de texte alternatif !',
		deko: 'Décoratif (alt="")',
		label: 'Alt : {text}',
		aria: 'Nom : {text}'
	},
	befehle: {
		titel: 'Commandes',
		suche: 'Rechercher une commande',
		hilfe: 'La saisie filtre. Les flèches choisissent, Entrée exécute, Échap ferme.',
		liste: 'Commandes',
		keine: 'Aucune commande trouvée. Essayez un autre mot.',
		anzahl: '{n} commandes trouvées.',
		anzahl1: '1 commande trouvée.',
		schliessen: 'Fermer les commandes',
		gruppen: { gehe: 'Aller à', sprache: 'Langue', ansicht: 'Affichage', werkzeuge: 'Outils' },
		ziele: [
			['#hauptinhalt', 'Retour en haut'],
			['#prinzipien', 'Quatre principes'],
			['#parcours', 'Parcours'],
			['#manifest', 'Manifeste'],
			['#spielwiese', 'Bac à sable'],
			['#hoeren', 'Exemple audio'],
			['#fragen', 'Questions critiques'],
			['#glossar', 'Glossaire']
		],
		sprache: 'Changer de langue : {name}',
		anfrage: 'Lancer un projet',
		pruefen: 'Tester cette page automatiquement',
		profil: 'Profil rapide : {name}'
	},
	vorlesen: {
		region: 'Lecture à voix haute',
		zurueck: 'Paragraphe précédent',
		pause: 'Pause',
		weiter: 'Continuer la lecture',
		vor: 'Paragraphe suivant',
		tempo: 'Vitesse',
		stopp: 'Arrêter la lecture',
		gestartet: 'Lecture à voix haute lancée.',
		markiert: 'Lecture du texte sélectionné.',
		beendet: 'Lecture à voix haute arrêtée.',
		gehtNicht:
			'La lecture ne marche pas pour le moment. Vérifiez que votre appareil a une synthèse vocale.',
		keinBrowser: 'Votre navigateur ne peut pas lire à voix haute.',
		einstellungen: 'Voix et vitesse',
		akzent: 'Voix et accent',
		andere: 'Sans région',
		langsam: 'lent',
		schnell: 'rapide',
		status: 'Voix : {stimme}. Vitesse : {tempo}.',
		regionen: {
			DE: 'Allemagne',
			AT: 'Autriche',
			CH: 'Suisse',
			LI: 'Liechtenstein',
			GB: 'Royaume-Uni',
			US: 'États-Unis',
			AU: 'Australie',
			CA: 'Canada',
			IE: 'Irlande',
			IN: 'Inde',
			NZ: 'Nouvelle-Zélande',
			ZA: 'Afrique du Sud',
			SG: 'Singapour',
			FR: 'France',
			BE: 'Belgique',
			LU: 'Luxembourg',
			AL: 'Albanie',
			XK: 'Kosovo',
			MK: 'Macédoine du Nord'
		}
	},
	parcours: {
		titel: 'Vous y arrivez ?',
		vorspann:
			'Six petites tâches, comme on en rencontre chaque jour sur le web. D’abord avec les barrières que beaucoup de sites ont encore. Puis vous allumez la lumière : l’accessibilité. Nous mesurons le temps.',
		tablist: 'Tâches',
		aufgaben: [
			{
				id: 'kontrast',
				name: 'Code pâle',
				adresse: 'shop.beispiel.al/gutschein',
				auftrag: 'Saisissez le code promo et utilisez-le.',
				einsicht:
					'Un texte pâle et fin a l’air élégant. Au soleil, sur un vieux téléphone ou avec une vue faible, il disparaît tout simplement.'
			},
			{
				id: 'lesen',
				name: 'Mur de texte',
				adresse: 'shop.beispiel.al/agb',
				auftrag: 'Trouvez : combien de jours avez-vous pour renvoyer un produit ?',
				einsicht:
					'Un mur de texte demande de l’énergie. Des phrases courtes et une structure claire aident tout le monde. Surtout les personnes dyslexiques ou qui lisent dans une langue étrangère.'
			},
			{
				id: 'navigation',
				name: 'Menu caché',
				adresse: 'shop.beispiel.al',
				auftrag: 'Ouvrez la page « Contact ».',
				einsicht:
					'Un menu qui ne marche qu’avec la souris exclut toutes les personnes qui naviguent au clavier, avec un contacteur ou avec la voix.'
			},
			{
				id: 'formular',
				name: 'Formulaire énigme',
				adresse: 'shop.beispiel.al/konto',
				auftrag: 'Créez un mot de passe que le site accepte.',
				einsicht: 'Cacher les règles oblige à deviner. Des indications claires rendent le contrôle.'
			},
			{
				id: 'zoom',
				name: 'Zoom 400 %',
				adresse: 'billets.beispiel.al/concert',
				auftrag:
					'La page est très agrandie, comme avec un zoom à 400 %. Ajoutez un billet au panier.',
				einsicht:
					'Beaucoup de personnes agrandissent les pages à 200 ou 400 %. Une page rigide les oblige à chercher sur le côté. Une page flexible se réorganise simplement en une colonne.'
			},
			{
				id: 'zeit',
				name: 'Limite de temps',
				adresse: 'cabinet.beispiel.al/rendez-vous',
				auftrag: 'Prenez rendez-vous au cabinet médical.',
				einsicht:
					'Une limite de temps met sous pression toutes les personnes qui tapent plus lentement, utilisent une aide technique ou prennent un moment pour réfléchir. Plus de temps ne coûte rien à la page.'
			}
		],
		status0: 'pas encore faite',
		status1: 'faite une fois',
		status2: 'terminée',
		fenster: 'Fenêtre de la tâche : {aufgabe}',
		zeit: 'Temps',
		dauerKurz: '{s} secondes',
		dauerLang: '{m} minutes {s} secondes',
		dauerLang1: '1 minute {s} secondes',
		starten: 'Commencer la tâche',
		startenLicht: 'Commencer avec la lumière',
		nochmal: 'Recommencer',
		mitLicht: 'Maintenant avec la lumière',
		aufgeben: 'Abandonner',
		geschafft: 'Réussi en {zeit}.',
		aufgegebenText: 'Vous avez abandonné. C’est normal.',
		keineFehler: 'Aucun essai raté',
		fehler1: '1 essai raté',
		fehler: '{n} essais ratés',
		ansageStart: 'Le temps tourne. {auftrag}',
		ansageFertig: 'Réussi en {zeit}.',
		ansageAufgegeben:
			'Vous avez abandonné. C’est normal. C’est exactement ici que beaucoup de personnes abandonnent, chaque jour.',
		ansageLichtAn: 'Lumière allumée : l’accessibilité est activée.',
		ansageLichtAus: 'Lumière éteinte : les barrières sont de retour.',
		licht: 'Lumière : accessibilité',
		lichtInfo: 'La même tâche, sans barrières. Le temps recommence.',
		vergleichTitel: 'Votre comparaison',
		mitBarrieren: 'Avec barrières',
		barrierefrei: 'Accessible',
		offen: 'pas encore faite',
		aufgegeben: 'abandonné',
		vergleich: 'Avec la lumière, vous étiez {x} fois plus rapide.',
		vergleichAufgegeben: 'Avec les barrières, impossible. Avec la lumière : {zeit}.',
		vergleichGleich:
			'À peu près aussi rapide les deux fois. Regardez les essais ratés et ce que vous avez ressenti.',
		gesamtTitel: 'Votre résultat.',
		gesamt: 'Avec les barrières, il vous a fallu {a}. Avec la lumière, seulement {b}.',
		gesamtAufgegeben: 'Pour {n} tâches, c’était impossible avec les barrières.',
		gesamtAufgegeben1: 'Pour 1 tâche, c’était impossible avec les barrières.',
		gesamtText:
			'Pour vous, c’était un test. Pour beaucoup de personnes, c’est ainsi chaque jour. L’accessibilité enlève le stress et rend la liberté de faire les choses soi-même.',
		szenen: {
			kontrast: {
				text: 'Votre code promo :',
				srCode: 'Le code est : {code}',
				label: 'Code promo',
				platzhalter: 'Code',
				einloesen: 'Utiliser',
				vageFehler: 'Invalide.',
				fehler: 'Le code n’est pas encore juste. Vérifiez les caractères en position {stellen}.',
				ok: 'Code utilisé : 10 % de réduction.'
			},
			lesen: {
				titel: 'Retours',
				saetze: [
					['Vous avez ', '14 jours', ' pour renvoyer un produit.'],
					['Le délai commence quand le colis arrive chez vous.'],
					['Le renvoi est gratuit.']
				],
				weitereTitel: 'Autres délais',
				weitere: [
					'Livraison : en général en 7 jours',
					'Commander des pièces de rechange : jusqu’à 30 jours après l’achat'
				],
				wand: 'CONDITIONS GÉNÉRALES DE VENTE art. 7 al. 3 let. b en relation avec l’art. 4 : sauf convention contraire, la livraison des marchandises commandées intervient en règle générale dans un délai de sept (7) jours ouvrables à compter de la conclusion du contrat, les retards ne donnant lieu à aucune indemnité ; tout droit de rétractation ou de retour doit être exercé par le consommateur par écrit dans un délai de quatorze (14) jours calendaires à compter de la réception de la marchandise, tandis que les pièces de rechange et accessoires peuvent être commandés à nouveau jusqu’à trente (30) jours après la date d’achat initiale sur indication du numéro de facture, dans la limite des stocks disponibles et sous réserve qu’aucun autre motif d’exclusion au sens du chiffre 12 ne s’applique.',
				frage: 'Combien de jours avez-vous pour renvoyer un produit ?',
				optionen: ['7 jours', '14 jours', '30 jours'],
				falsch: 'Ce n’est pas juste. Relisez attentivement.',
				vageFalsch: 'Faux.',
				ok: 'Juste : 14 jours.'
			},
			navigation: {
				logo: 'Lumi Shop',
				menue: 'Menu de la boutique d’exemple',
				links: ['Boutique', 'À propos', 'Aide', 'Contact'],
				mehr: 'Plus',
				seiten: {
					start: 'Bienvenue dans la boutique.',
					shop: 'Boutique : billets et bons.',
					ueber: 'À propos : une petite boutique à Tirana.',
					hilfe: 'Aide : questions et réponses.',
					kontakt: 'Contact : hello@beispiel.al. Trouvé !'
				},
				tastaturHinweis:
					'Impossible d’avancer au clavier ? C’est exactement la barrière. Alors « Abandonner » est le bon choix.'
			},
			formular: {
				label: 'Mot de passe',
				platzhalter: 'Mot de passe',
				weiter: 'Créer le compte',
				vageFehler: 'Erreur 0x3F : saisie invalide.',
				regelHinweis:
					'Remarque : respecter la politique de mot de passe selon le point 4.2 (min. 10 caractères, chiffre, majuscule, sans espaces).',
				regelnTitel: 'Votre mot de passe doit avoir :',
				regeln: ['au moins 10 caractères', 'un chiffre', 'une majuscule', 'aucun espace'],
				fehlt: 'Il manque encore : {liste}.',
				erfuellt: 'fait',
				offen: 'manque encore',
				zeigen: 'Afficher le mot de passe',
				verbergen: 'Masquer le mot de passe',
				ok: 'Compte créé. Bienvenue !'
			},
			zoom: {
				zoom: 'Zoom 400 %',
				bereich: 'Billetterie, très agrandie',
				logo: 'Lumi Tickets',
				werbung: 'Aujourd’hui seulement : 20 % de réduction sur tout !',
				titel: 'Concert à l’amphithéâtre',
				text: 'Une soirée de musique en plein air. Ouverture des portes à 19 h. Placement libre.',
				preis: '2 500 leks',
				anzahl: 'Quantité',
				kaufen: 'Ajouter au panier',
				ok1: 'Dans votre panier : 1 billet.',
				ok: 'Dans votre panier : {n} billets.'
			},
			zeit: {
				praxis: 'Cabinet du Parc',
				keinLimit: 'Pas de limite de temps',
				sitzung: 'Session : {zeit}',
				abgelaufen: 'Session expirée. Veuillez recommencer.',
				name: 'Nom',
				email: 'E-mail',
				email2: 'Répéter l’e-mail',
				termin: 'Rendez-vous',
				termine: ['Lundi, 10 h 00', 'Mardi, 14 h 30', 'Mercredi, 9 h 00'],
				buchen: 'Prendre rendez-vous',
				vageFehler: 'Saisie incorrecte.',
				felder: ['nom', 'e-mail avec @', 'rendez-vous'],
				fehlt: 'Il manque encore : {liste}.',
				ok: 'Réservé : {termin}. À bientôt !'
			}
		}
	},
	manifest: {
		titel: 'Pourquoi nous le faisons.',
		saetze: [
			'L’accessibilité n’est pas un bonus.',
			'C’est le moment où personne n’a plus besoin de demander.',
			'Un homme achète lui-même son billet de train à minuit.',
			'Une femme prend elle-même son rendez-vous chez le médecin.',
			'Un étudiant envoie lui-même sa candidature, avec un lecteur d’écran.',
			'Pas parce que quelqu’un aide.',
			'Mais parce que le site est bien construit.',
			'C’est ça, la liberté.',
			'Et elle commence dans le code.'
		],
		gold: ['lui-même', 'elle-même', 'liberté', 'code'],
		unterschrift: 'Punkto, studio pour un web accessible'
	},
	spielwiese: {
		titel: 'Cassez tout.',
		vorspann:
			'Quatre composants présents sur presque tous les sites. Désactivez des règles une par une et voyez tout de suite ce qu’un lecteur d’écran sait encore. Testez tout avec la souris et avec la touche Tab.',
		tablist: 'Composants',
		tabs: [
			['knopf', 'Bouton'],
			['formular', 'Formulaire'],
			['dialog', 'Dialogue'],
			['akkordeon', 'Accordéon']
		],
		regelnTitel: 'Règles',
		regelnInfo: 'Chaque règle vient des WCAG. Désactivez-en une et testez à nouveau le composant.',
		stand: '{n} règles actives sur {m}',
		alleAn: 'Tout activer',
		alleAus: 'Tout désactiver',
		ansageAlleAn: 'Toutes les règles sont actives. Le composant est accessible.',
		ansageAlleAus: 'Toutes les règles sont désactivées. Le composant a maintenant {n} erreurs.',
		heil: 'Accessible',
		kaputt: '{n} erreurs ajoutées',
		kaputt1: '1 erreur ajoutée',
		sieht: 'Ce que reçoit un lecteur d’écran',
		sagt: 'Un lecteur d’écran dit : « {text} »',
		sagtNichts: 'Un lecteur d’écran ne dit rien ici.',
		anhoeren: 'Écouter',
		rolle: 'Rôle',
		name: 'Nom',
		zustand: 'État',
		beschreibung: 'Description',
		tastatur: 'Clavier',
		keineRolle: 'aucun',
		keinName: 'aucun nom',
		keinZustand: 'aucun',
		keineBeschreibung: 'aucune',
		erreichbar: 'atteignable avec Tab',
		nichtErreichbar: 'pas atteignable avec Tab',
		quellen: {
			'aria-labelledby': 'depuis aria-labelledby',
			'aria-label': 'depuis aria-label',
			value: 'depuis value',
			label: 'depuis le <label>',
			alt: 'depuis alt',
			legend: 'depuis la <legend>',
			inhalt: 'depuis le texte de l’élément',
			title: 'depuis title (faible)',
			placeholder: 'seulement depuis le texte indicatif (faible)'
		},
		code: 'Voir le code HTML',
		codeInfo: 'Lu en direct dans la page. Il change à chaque interrupteur.',
		knopf: {
			kopf: 'Bouton avec icône',
			hinweis: 'Cliquez sur le cœur. Ou allez-y avec Tab et appuyez sur Espace.',
			name: 'Enregistrer',
			gemerkt: 'Enregistré',
			nichtGemerkt: 'Pas enregistré',
			regeln: [
				{
					id: 'element',
					name: 'Vrai <button>',
					text: 'Sinon, on ne l’atteint pas avec Tab. Entrée et Espace ne font rien non plus.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'name',
					name: 'Nom pour les lecteurs d’écran',
					text: 'Un cœur sans texte s’appelle juste « bouton ». aria-label lui donne le nom « Enregistrer ».',
					wcag: '4.1.2'
				},
				{
					id: 'zustand',
					name: 'Annoncer l’état',
					text: 'aria-pressed dit « enfoncé » ou « non enfoncé ». Un lecteur d’écran ne voit pas la couleur.',
					wcag: '4.1.2'
				},
				{
					id: 'fokus',
					name: 'Focus visible',
					text: 'Un cadre montre où se trouve le clavier.',
					wcag: '2.4.7'
				},
				{
					id: 'groesse',
					name: 'Assez grand',
					text: 'Au moins 24 sur 24 pixels. Utile pour les mains qui tremblent et les petits écrans.',
					wcag: '2.5.8'
				}
			]
		},
		formular: {
			kopf: 'Formulaire avec message d’erreur',
			hinweis: 'Envoyez le formulaire vide ou écrivez une adresse sans @.',
			titel: 'Newsletter',
			label: 'Adresse e-mail',
			platzhalter: 'E-mail',
			knopf: 'S’inscrire',
			fehlerLeer: 'Veuillez saisir votre adresse e-mail.',
			fehlerAt: 'Il manque un @. Par exemple : name@mail.al',
			fehlerFormat: 'Ce n’est pas une adresse e-mail valide. Par exemple : name@mail.al',
			danke: 'Merci ! Ce n’était qu’un test. Nous n’envoyons rien.',
			regeln: [
				{
					id: 'label',
					name: 'Étiquette visible',
					text: 'Un texte indicatif disparaît quand on écrit. Une étiquette reste.',
					wcag: '1.3.1, 3.3.2'
				},
				{
					id: 'text',
					name: 'Erreur en texte',
					text: 'Un cadre rouge ne suffit pas. Tout le monde ne voit pas le rouge.',
					wcag: '1.4.1, 3.3.1'
				},
				{
					id: 'verknuepft',
					name: 'Erreur liée au champ',
					text: 'aria-invalid et aria-describedby : le lecteur d’écran lit l’erreur directement avec le champ.',
					wcag: '1.3.1, 3.3.1'
				},
				{
					id: 'ansage',
					name: 'Focus vers l’erreur',
					text: 'Après l’envoi, le focus va dans le champ. Sinon, personne ne remarque l’erreur.',
					wcag: '3.3.1, 4.1.3'
				},
				{
					id: 'autocomplete',
					name: 'Saisie automatique',
					text: 'autocomplete="email" : le navigateur peut remplir l’adresse lui-même.',
					wcag: '1.3.5'
				}
			]
		},
		dialog: {
			kopf: 'Dialogue de confirmation',
			hinweis: 'Ouvrez le dialogue avec Entrée. Puis appuyez sur Tab, Maj + Tab et Échap.',
			oeffnen: 'Se désabonner de la newsletter',
			titel: 'Se désabonner de la newsletter ?',
			text: 'Vous ne recevrez plus d’e-mails de notre part.',
			abbrechen: 'Annuler',
			bestaetigen: 'Oui, me désabonner',
			erledigt: 'Désabonnement fait. Ce n’était qu’un test.',
			abgebrochen: 'Rien ne s’est passé. Vous êtes toujours abonné.',
			fokusWeg:
				'Le focus est perdu. Les lecteurs d’écran sautent alors souvent en haut de la page.',
			regeln: [
				{
					id: 'rolle',
					name: 'Rôle et titre',
					text: 'role="dialog", aria-modal et un titre. Ainsi, tout le monde sait qu’une fenêtre est ouverte.',
					wcag: '1.3.1, 4.1.2'
				},
				{
					id: 'hinein',
					name: 'Le focus entre',
					text: 'Sinon, le focus reste derrière la fenêtre.',
					wcag: '2.4.3'
				},
				{
					id: 'falle',
					name: 'Le focus reste dedans',
					text: 'Tab tourne en boucle dans la fenêtre, pas sur la page derrière.',
					wcag: '2.4.3'
				},
				{
					id: 'escape',
					name: 'Échap ferme',
					text: 'La sortie rapide, sans souris.',
					wcag: '2.1.1'
				},
				{
					id: 'zurueck',
					name: 'Le focus revient',
					text: 'Après la fermeture, on continue là où on était.',
					wcag: '2.4.3'
				}
			]
		},
		akkordeon: {
			kopf: 'Accordéon avec trois questions',
			hinweis: 'Ouvrez les questions avec un clic, Entrée ou Espace.',
			titel: 'Questions fréquentes',
			pfeil: 'Flèche vers le bas',
			eintraege: [
				[
					'Combien de temps dure un audit ?',
					'En général une semaine. Ensuite, vous recevez un rapport avec toutes les erreurs.'
				],
				['Combien ça coûte ?', 'Cela dépend de la taille du site. Demandez-nous simplement.'],
				[
					'Mon site doit-il être accessible ?',
					'Dans l’UE, oui pour beaucoup de boutiques et de services en ligne, depuis juin 2025.'
				]
			],
			regeln: [
				{
					id: 'taste',
					name: 'Vrai bouton',
					text: 'L’en-tête est un button. Il marche donc avec Tab, Entrée et Espace.',
					wcag: '2.1.1, 4.1.2'
				},
				{
					id: 'zustand',
					name: 'Annoncer l’état',
					text: 'aria-expanded dit « développé » ou « réduit ».',
					wcag: '4.1.2'
				},
				{
					id: 'ueberschrift',
					name: 'Dans un titre',
					text: 'Les lecteurs d’écran sautent de titre en titre avec la touche H.',
					wcag: '1.3.1, 2.4.6'
				},
				{
					id: 'symbol',
					name: 'Flèche masquée',
					text: 'aria-hidden sur la flèche. Sinon, le lecteur d’écran lit aussi « flèche vers le bas ».',
					wcag: '1.1.1'
				},
				{
					id: 'fokus',
					name: 'Focus visible',
					text: 'Un cadre montre où se trouve le clavier.',
					wcag: '2.4.7'
				}
			]
		}
	},
	screenreader: {
		name: 'Simulateur de lecteur d’écran',
		start: 'Lancer le simulateur de lecteur d’écran',
		beenden: 'Quitter le simulateur',
		vorhang: 'Écran noir',
		vorhangText:
			'L’écran est éteint. Beaucoup de personnes aveugles utilisent le web ainsi : seulement avec le clavier et la voix.',
		intro:
			'Simulateur de lecteur d’écran activé. L’écran est noir. Appuyez sur Tab, sur H pour les titres ou sur Flèche bas pour lire. Échap pour quitter.',
		ende: 'Simulateur de lecteur d’écran désactivé.',
		tastenTitel: 'Touches du simulateur',
		tasten: [
			['Tab', 'élément suivant'],
			['H', 'titre'],
			['D', 'zone'],
			['K', 'lien'],
			['↓ ↑', 'lire'],
			['Maj', 'en arrière'],
			['Ctrl', 'silence'],
			['Échap', 'quitter']
		],
		keineUeberschrift: 'Plus d’autre titre.',
		keinBereich: 'Plus d’autre zone.',
		keinLink: 'Plus d’autre lien.',
		seitenEnde: 'Fin de la page.',
		seitenAnfang: 'Début de la page.',
		keineStimme:
			'Votre appareil n’a pas de synthèse vocale. Ici, vous lisez ce que dirait un lecteur d’écran.',
		erleben: {
			titel: 'Et sans écran du tout ?',
			text: 'Le simulateur rend l’écran noir et lit ce que dit un lecteur d’écran. Vous vous orientez seulement avec le clavier et les oreilles. Avec Échap, vous revenez à tout moment.',
			mobil: 'Idéal avec un vrai clavier.'
		}
	},
	schalter: { an: 'oui', aus: 'non' },
	infotipp: { frage: 'Que veut dire {begriff} ?' }
};
