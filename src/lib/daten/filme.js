// Das Programm vom Kino Lumi. Alle Filme sind erfunden.
// Die Plakate liegen als SVG-Dateien in static/plakate.

export const filme = [
	{
		id: 'nachtzug',
		titel: 'Nachtzug nach Durrës',
		genre: 'Drama',
		dauer: 104,
		ab: 12,
		text: 'Eine Lokführerin fährt ihre letzte Nachtschicht. Unterwegs steigen Menschen ein, die sie nie mehr vergisst.',
		plakat: '/plakate/plakat-01.svg',
		// Gute Alt-Texte beschreiben, was wichtig ist. Nicht "Bild von" schreiben, das sagt der Screenreader schon.
		plakatAlt: 'Ein Zug fährt nachts durch eine dunkle Ebene. Nur seine gelben Fenster leuchten.',
		zeiten: [{ zeit: '17:30', extra: 'mit Untertiteln' }, { zeit: '20:15' }]
	},
	{
		id: 'rozafa',
		titel: 'Die Mauer von Rozafa',
		genre: 'Historienfilm',
		dauer: 131,
		ab: 16,
		text: 'Drei Brüder bauen eine Burg auf dem Hügel. Jede Nacht fällt die Mauer wieder ein. Ein altes Versprechen soll sie halten.',
		plakat: '/plakate/plakat-02.svg',
		plakatAlt:
			'Eine dunkle Burgmauer auf einem Hügel vor rotem Himmel, darüber ein großer heller Mond.',
		zeiten: [{ zeit: '19:00' }, { zeit: '21:45' }]
	},
	{
		id: 'theth',
		titel: 'Schnee über Theth',
		genre: 'Dokumentarfilm',
		dauer: 88,
		ab: 0,
		text: 'Ein Winter in einem Bergdorf ohne Straße. Ein ruhiger Film über Holz, Stille und Nachbarn.',
		plakat: '/plakate/plakat-03.svg',
		plakatAlt: 'Weiße Berggipfel, unten ein kleines Haus mit Rauch aus dem Kamin.',
		zeiten: [{ zeit: '16:00', extra: 'mit Audiodeskription' }, { zeit: '18:15' }]
	},
	{
		id: 'bunker',
		titel: 'Der Bunker meines Opas',
		genre: 'Komödie',
		dauer: 97,
		ab: 6,
		text: 'Ein Enkel will aus dem alten Bunker im Garten ein Café machen. Der Opa hat ganz andere Pläne.',
		plakat: '/plakate/plakat-04.svg',
		plakatAlt:
			'Ein runder Betonbunker unter rosa Himmel. Oben drauf steht eine dampfende Kaffeetasse.',
		zeiten: [{ zeit: '18:00' }, { zeit: '20:30', extra: 'mit Untertiteln' }]
	}
];

/** Findet einen Film über seine id. */
export function filmMitId(id) {
	return filme.find((film) => film.id === id) ?? filme[0];
}

/** "ab 12 Jahren" oder "ohne Altersgrenze" */
export function altersText(ab) {
	return ab === 0 ? 'ohne Altersgrenze' : `ab ${ab} Jahren`;
}
