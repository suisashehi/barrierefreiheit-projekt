// Sitzplan für Saal 1: sechs Reihen (A bis F) mit je zehn Plätzen.

const REIHEN = ['A', 'B', 'C', 'D', 'E', 'F'];
export const PLAETZE_PRO_REIHE = 10;

/**
 * Kleiner Zufallsgenerator mit Startwert (mulberry32).
 * Gleicher Startwert = gleiche Zahlen. So sind bei jeder Vorstellung
 * immer dieselben Plätze belegt und die Demo läuft jedes Mal gleich.
 */
function zufall(startwert) {
	let s = startwert | 0;
	return () => {
		s = (s + 0x6d2b79f5) | 0;
		let t = Math.imul(s ^ (s >>> 15), 1 | s);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Macht aus einem Text eine Zahl, z. B. aus "nachtzug-20:15". */
function hash(text) {
	let h = 0;
	for (const zeichen of text) h = (h * 31 + zeichen.charCodeAt(0)) | 0;
	return h;
}

/** Erstellt den Sitzplan für eine Vorstellung. */
export function sitzplan(vorstellungId) {
	const naechste = zufall(hash(vorstellungId));
	return REIHEN.map((reihe) => ({
		name: reihe,
		sitze: Array.from({ length: PLAETZE_PRO_REIHE }, (_, i) => {
			const nummer = i + 1;
			// Reihe F, Platz 1 und 2: Plätze für Rollstühle, direkt am Eingang.
			const rollstuhl = reihe === 'F' && nummer <= 2;
			return {
				id: `${reihe}${nummer}`,
				reihe,
				nummer,
				rollstuhl,
				belegt: !rollstuhl && naechste() < 0.3
			};
		})
	}));
}
