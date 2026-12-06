// Zustand vom Screenreader-Simulator (Taste R, Cockpit, Befehle, Abschnitt "Erlebe es selbst").
// Absichtlich NICHT gespeichert: Nach dem Neuladen soll niemand vor einem schwarzen Bildschirm sitzen.

class Simulator {
	an = $state(false);
	vorhang = $state(true);
}

export const simulator = new Simulator();

export function simulatorUmschalten() {
	simulator.an = !simulator.an;
	if (simulator.an) simulator.vorhang = true;
}
