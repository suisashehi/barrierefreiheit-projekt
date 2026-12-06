// Setzt beim Erzeugen jeder Seite die richtige Sprache in <html lang="...">.
// So stimmt die Sprache schon im fertigen HTML, bevor JavaScript läuft (WCAG 3.1.1).
export async function handle({ event, resolve }) {
	const lang = ['en', 'sq', 'fr'].includes(event.params.lang) ? event.params.lang : 'de';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%sprache%', lang)
	});
}
