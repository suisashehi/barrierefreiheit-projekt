// Gemeinsamer Zustand für alle Werkzeuge im Labor.
// Die Endung .svelte.js erlaubt uns, $state auch außerhalb von Komponenten zu benutzen.

class Labor {
	/** Welche Sehschwäche simuliert wird */
	sicht = $state('normal');
	/** Maus sperren, nur Tastatur erlaubt */
	nurTastatur = $state(false);
	/** Tab-Reihenfolge als Pfad über der Seite zeigen */
	tabPfad = $state(false);
	/** Erklärungen direkt an den Problemstellen zeigen */
	hinweise = $state(false);
	/** Bildschirmvorhang: alles schwarz, nur Sprache und Untertitel (wie bei VoiceOver) */
	vorhang = $state(false);
	/** Welches Seitenpanel offen ist: null, 'bericht' oder 'leser' */
	panel = $state(null);

	/** Letztes Ergebnis vom Prüfer. $state.raw, weil DOM-Elemente darin stecken. */
	bericht = $state.raw(null);
	/** Element, das gerade gelb markiert wird: { el, text, bleibt } */
	markierung = $state.raw(null);
	/** Zählt hoch, wenn sich die Seite ändert. Overlays rechnen dann neu. */
	stand = $state(0);
	/** Höhe der Werkzeugleiste unten, damit das Panel nicht darunter liegt */
	dockHoehe = $state(72);

	/** Wird von der Bühne gesetzt: startet den Prüfer sofort. */
	jetztPruefen = () => {};
}

export const labor = new Labor();

/** Markiert ein Element auf der Seite und scrollt dorthin. */
export function markiere(el, text = '', bleibt = false) {
	if (!el) return;
	labor.markierung = { el, text, bleibt, zeit: Date.now() };
}
