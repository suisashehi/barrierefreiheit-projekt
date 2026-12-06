// Erlaubte Sprachen in der Adresse: /en, /sq und /fr. Deutsch ist die Startseite ohne Kürzel (/).
// SvelteKit 3: alle Parameter-Prüfer stehen in dieser einen Datei.
import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	sprache: (wert) => (['en', 'sq', 'fr'].includes(wert) ? wert : undefined)
});
