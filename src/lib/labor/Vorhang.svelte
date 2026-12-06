<!--
  Bildschirmvorhang (wie "Screen Curtain" bei VoiceOver auf dem iPhone und Mac).
  Der Bildschirm wird schwarz. Man hört nur noch, was ein Screenreader sagen würde,
  und sieht es zusätzlich als Untertitel (für alle im Raum).

  So funktioniert es:
  - focusin: Bei jedem neuen Fokus sagen wir Name, Rolle und Zustand des Elements.
  - MutationObserver: Ändert sich ein Live-Bereich (role="status", aria-live), lesen wir ihn vor.
  - Die Maus ist gesperrt. Blinde Menschen benutzen keine Maus.
-->
<script>
	import { labor } from './labor.svelte.js';
	import { ansageFuer } from './lesebaum.js';
	import { sprich, verstummen } from './sprache.js';

	let untertitel = $state({ rolle: '', text: '' });

	function sage(rolle, text) {
		untertitel = { rolle, text };
		verstummen();
		sprich(text);
	}

	$effect(() => {
		if (!labor.vorhang) return;
		const root = document.getElementById('buehne-inhalt');

		const fokus = (e) => {
			if (!root?.contains(e.target)) return;
			const ansage = ansageFuer(e.target);
			sage(ansage.rolleText, ansage.sprechtext);
		};

		// Live-Bereiche mithören, z. B. "Platz C5 gewählt"
		const beobachter = new MutationObserver((aenderungen) => {
			for (const a of aenderungen) {
				const ziel = a.target.nodeType === Node.ELEMENT_NODE ? a.target : a.target.parentElement;
				const bereich = ziel?.closest('[role="status"], [role="alert"], [aria-live]');
				const text = bereich?.textContent.trim();
				if (bereich && text) {
					// Kurz warten, damit zuerst die Fokus-Ansage fertig ist
					setTimeout(() => {
						untertitel = { rolle: 'Live-Bereich', text };
						sprich(text);
					}, 350);
					return;
				}
			}
		});
		if (root) beobachter.observe(root, { subtree: true, childList: true, characterData: true });

		document.addEventListener('focusin', fokus);
		sage('Labor', 'Bildschirmvorhang an. Du siehst nichts mehr. Benutze die Tab-Taste.');

		return () => {
			document.removeEventListener('focusin', fokus);
			beobachter.disconnect();
			verstummen();
		};
	});

	// Mausklicks auf den Vorhang sollen den Fokus nicht verschieben.
	function sperre(knoten) {
		const stopp = (e) => e.preventDefault();
		knoten.addEventListener('mousedown', stopp);
		return () => knoten.removeEventListener('mousedown', stopp);
	}
</script>

{#if labor.vorhang}
	<div class="vorhang" aria-hidden="true" {@attach sperre}>
		<p class="oben">
			Bildschirmvorhang: So erleben blinde Menschen die Seite. Tab, Enter, Leertaste und
			Pfeiltasten.
		</p>
		{#if untertitel.text}
			<div class="untertitel" style:bottom="{labor.dockHoehe + 40}px">
				<span class="rolle">{untertitel.rolle}</span>
				<p>{untertitel.text}</p>
			</div>
		{/if}
	</div>
{/if}

<style>
	.vorhang {
		position: fixed;
		inset: 0;
		z-index: 42;
		background: #000;
		cursor: not-allowed;
	}
	.oben {
		position: fixed;
		top: 1.2rem;
		left: 50%;
		transform: translateX(-50%);
		width: max-content;
		max-width: calc(100vw - 2rem);
		padding: 0.5rem 1.1rem;
		border-radius: 999px;
		border: 1px solid rgb(255 255 255 / 0.15);
		color: var(--color-leise);
		font-size: 0.95rem;
		text-align: center;
	}
	/* Untertitel wie im Kino: groß, mittig, gut lesbar */
	.untertitel {
		position: fixed;
		left: 50%;
		transform: translateX(-50%);
		width: min(56rem, calc(100vw - 2rem));
		text-align: center;
	}
	.rolle {
		display: inline-block;
		padding: 0.2rem 0.7rem;
		border-radius: 999px;
		background: var(--color-leit);
		color: var(--color-nacht);
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 700;
	}
	.untertitel p {
		margin-top: 0.6rem;
		color: #fff;
		font-size: clamp(1.6rem, 3.2vw, 2.6rem);
		font-weight: 700;
		line-height: 1.25;
		text-shadow: 0 2px 0 #000;
	}
</style>
