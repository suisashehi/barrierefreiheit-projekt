// Ansagen für Screenreader über zwei Live-Bereiche (siehe Ansage.svelte).
// "polite" wartet, bis der Screenreader fertig ist. "assertive" unterbricht (nur für Fehler).

class Ansage {
	hoeflich = $state('');
	dringend = $state('');
}

export const ansage = new Ansage();

export function ansagen(text, dringend = false) {
	const feld = dringend ? 'dringend' : 'hoeflich';
	// Erst leeren, dann setzen: So wird auch derselbe Text ein zweites Mal vorgelesen.
	ansage[feld] = '';
	setTimeout(() => (ansage[feld] = text), 60);
}
