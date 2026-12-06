<!--
  Fokus-Modus: Markiert den Abschnitt in der Mitte vom Bildschirm mit .im-fokus.
  Alle anderen Abschnitte werden blass (CSS in layout.css). Bekommt ein Element den Tastatur-Fokus,
  wird sein Abschnitt sofort hell. So landet man nie mit Tab in einem blassen Bereich.
  Läuft nur, solange der Fokus-Modus an ist.
-->
<script>
	import { einstellungen } from './einstellungen.svelte.js';

	$effect(() => {
		if (!einstellungen.fokusmodus) return;
		const main = document.querySelector('main');
		if (!main) return;
		const teile = [...main.children];
		let aktuell = null;

		function setzen(el) {
			if (!el || el === aktuell) return;
			aktuell?.classList.remove('im-fokus');
			aktuell = el;
			el.classList.add('im-fokus');
		}

		const beobachter = new IntersectionObserver(
			(eintraege) => {
				for (const e of eintraege) if (e.isIntersecting) setzen(e.target);
			},
			{ rootMargin: '-45% 0px -45% 0px' }
		);
		teile.forEach((t) => beobachter.observe(t));

		function fokus(e) {
			setzen(teile.find((t) => t.contains(e.target)));
		}
		document.addEventListener('focusin', fokus);

		// Am Anfang: der Abschnitt, der der Mitte am nächsten ist
		const mitte = innerHeight / 2;
		setzen(
			teile.find((t) => {
				const r = t.getBoundingClientRect();
				return r.top <= mitte && r.bottom >= mitte;
			}) ?? teile[0]
		);

		return () => {
			beobachter.disconnect();
			document.removeEventListener('focusin', fokus);
			teile.forEach((t) => t.classList.remove('im-fokus'));
		};
	});
</script>
