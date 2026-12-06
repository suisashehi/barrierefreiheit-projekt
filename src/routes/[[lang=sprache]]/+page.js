// Alle drei Sprachen werden beim Bauen fertig erzeugt (adapter-static).
export const prerender = true;

export function entries() {
	return [{ lang: 'en' }, { lang: 'sq' }, { lang: 'fr' }];
}
