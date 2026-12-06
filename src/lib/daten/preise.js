// Preise in Euro. Die Vorher-Version versteckt einige davon, die Nachher-Version zeigt alles.

export const TICKET = 8;
export const SERVICE = 1; // Nachher: fair und von Anfang an sichtbar
export const SERVICE_VERSTECKT = 3.5; // Vorher: taucht erst im letzten Schritt auf
export const SNACK = 6.9;
export const TICKETSCHUTZ = 2.49;
export const MAX_PLAETZE = 6;

const format = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

/** 16 -> "16,00 €" */
export function euro(betrag) {
	return format.format(betrag);
}
