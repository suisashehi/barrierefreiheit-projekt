// Hilfsfunktionen rund um Tastatur und Fokus.

import { sichtbar } from './zugang.js';

// Alles, was der Browser von sich aus fokussieren kann.
const FOKUSSIERBAR =
	'a[href], button, input, select, textarea, summary, iframe, [contenteditable="true"], [tabindex]';

// Alles, was von sich aus bedienbar ist (oder es sein will).
const BEDIENBAR =
	'a[href], button, input, select, textarea, summary, label, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

/**
 * Die Reihenfolge, in der die Tab-Taste durch die Seite springt.
 * 1. Elemente mit tabindex > 0 zuerst (aufsteigend). Das ist fast immer ein Fehler.
 * 2. Danach alle anderen in DOM-Reihenfolge.
 */
export function tabReihenfolge(root) {
	const kandidaten = [...root.querySelectorAll(FOKUSSIERBAR)].filter((el) => {
		if (el.disabled || el.type === 'hidden') return false;
		if (el.closest('[inert]')) return false;
		if (el.tabIndex < 0) return false;
		return sichtbar(el);
	});

	// Radiobuttons mit gleichem Namen sind EIN Tab-Stopp. Innen wechselt man mit den Pfeiltasten.
	const gruppen = new Set();
	const stopps = [];
	for (const el of kandidaten) {
		if (el.type === 'radio' && el.name) {
			if (gruppen.has(el.name)) continue;
			gruppen.add(el.name);
			const gruppe = kandidaten.filter((r) => r.type === 'radio' && r.name === el.name);
			stopps.push(gruppe.find((r) => r.checked) ?? el);
			continue;
		}
		stopps.push(el);
	}

	const positiv = stopps.filter((el) => el.tabIndex > 0).sort((a, b) => a.tabIndex - b.tabIndex);
	return [...positiv, ...stopps.filter((el) => el.tabIndex === 0)];
}

/**
 * Findet Elemente, die klickbar aussehen (cursor: pointer), aber mit der Tastatur nicht erreichbar sind.
 * Typisch: <div onclick={...}>. Mit der Maus geht es, mit Tab kommt man nie hin.
 */
export function nurMitMaus(root) {
	const treffer = [];
	for (const el of root.querySelectorAll('*')) {
		if (el.matches(BEDIENBAR) || el.closest(BEDIENBAR)) continue;
		if (getComputedStyle(el).cursor !== 'pointer') continue;

		// cursor wird vererbt. Wir melden nur das äußerste Element.
		const eltern = el.parentElement;
		if (eltern && eltern !== root && getComputedStyle(eltern).cursor === 'pointer') continue;

		if (sichtbar(el)) treffer.push(el);
	}
	return treffer;
}
