// Text in Brailleschrift (Unicode). Basisschrift ohne Kürzungen.
// Die Buchstaben a bis z sind in Deutsch, Englisch und Französisch gleich.
// Albanisch hat eigene Zellen: ë, ç und die Doppelbuchstaben (gj, sh, th ...) sind je EINE Zelle,
// und q ist anders als im Deutschen (Quelle: Albanian Braille, Wikipedia).
const ABC = {
	a: '⠁',
	b: '⠃',
	c: '⠉',
	d: '⠙',
	e: '⠑',
	f: '⠋',
	g: '⠛',
	h: '⠓',
	i: '⠊',
	j: '⠚',
	k: '⠅',
	l: '⠇',
	m: '⠍',
	n: '⠝',
	o: '⠕',
	p: '⠏',
	q: '⠟',
	r: '⠗',
	s: '⠎',
	t: '⠞',
	u: '⠥',
	v: '⠧',
	w: '⠺',
	x: '⠭',
	y: '⠽',
	z: '⠵',
	ö: '⠪',
	à: '⠷',
	' ': '⠀'
};
const SHQIP = {
	ç: '⠩',
	ë: '⠡',
	q: '⠯',
	dh: '⠹',
	gj: '⠻',
	ll: '⠷',
	nj: '⠫',
	rr: '⠟',
	sh: '⠱',
	th: '⠾',
	xh: '⠮',
	zh: '⠳'
};
const PUNKT = { de: '⠄', en: '⠲', fr: '⠲', sq: '⠲' };

/** "das web" -> "⠙⠁⠎⠀⠺⠑⠃" */
export function zuBraille(text, sprache = 'de') {
	const zeichen = [...text.toLowerCase()];
	let ergebnis = '';
	for (let i = 0; i < zeichen.length; i++) {
		const z = zeichen[i];
		if (sprache === 'sq') {
			const doppel = z + (zeichen[i + 1] ?? '');
			if (SHQIP[doppel]) {
				ergebnis += SHQIP[doppel];
				i++;
				continue;
			}
			if (SHQIP[z]) {
				ergebnis += SHQIP[z];
				continue;
			}
		}
		ergebnis += z === '.' ? PUNKT[sprache] : (ABC[z] ?? '');
	}
	return ergebnis;
}

/** Punkte einer Zelle als Zahl: Bit 0 bis 5 = Punkt 1 bis 6 */
export function punkteVon(zeichen) {
	return zeichen.codePointAt(0) - 0x2800;
}
