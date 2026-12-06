<!--
  Alt-Texte zeigen (Cockpit oder Taste T): An jedes Bild kommt ein Schild mit seinem Alt-Text.
  - Gelb: Das Bild hat einen Alt-Text. Grau gestrichelt: Deko-Bild (alt=""). Rot: alt fehlt ganz.
  - Bilder, die für Screenreader versteckt sind (aria-hidden, inert), bekommen kein Schild.
  - Die Schilder sind nur Bild (aria-hidden): Screenreader lesen den Alt-Text ohnehin selbst vor.
  - Die Lage wird neu berechnet, wenn sich die Seite ändert (Größe, neue Bilder, anderer Alt-Text).
-->
<script>
	import { t } from '#lib/i18n';
	import { einstellungen } from './einstellungen.svelte.js';

	let schilder = $state([]);
	let versatz = $state({ x: 0, y: 0 });
	let wurzel = $state();

	function sammeln() {
		const liste = [];
		const belegt = [];
		for (const el of document.querySelectorAll('img, svg[role="img"], [role="img"]')) {
			if (wurzel?.contains(el)) continue;
			if (el.closest('[aria-hidden="true"], [inert], dialog:not([open])')) continue;
			const r = el.getBoundingClientRect();
			if (r.width < 24 || r.height < 16) continue;
			if (
				el.checkVisibility &&
				!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })
			)
				continue;
			let art;
			let text;
			if (el.localName === 'img') {
				const alt = el.getAttribute('alt');
				if (alt === null) [art, text] = ['fehlt', t('alttext.fehlt')];
				else if (!alt.trim()) [art, text] = ['deko', t('alttext.deko')];
				else [art, text] = ['gut', t('alttext.label', { text: alt.trim() })];
			} else {
				const name = el.getAttribute('aria-label')?.trim();
				[art, text] = name
					? ['gut', t('alttext.aria', { text: name })]
					: ['fehlt', t('alttext.fehlt')];
			}
			const x = r.left + scrollX + 6;
			let y = r.top + scrollY + 6;
			// Zwei Bilder übereinander (Vorher/Nachher-Regler): Schilder nicht stapeln
			while (belegt.some((p) => Math.abs(p.x - x) < 60 && Math.abs(p.y - y) < 36)) y += 40;
			belegt.push({ x, y });
			liste.push({ x, y, breite: Math.max(150, Math.min(r.width - 12, 380)), art, text });
		}
		schilder = liste;
		versatz = { x: scrollX, y: scrollY };
	}

	$effect(() => {
		if (!einstellungen.alttexte) {
			schilder = [];
			return;
		}
		t('meta.locale'); // neu sammeln, wenn die Sprache wechselt
		let uhr = 0;
		const spaeter = () => {
			clearTimeout(uhr);
			uhr = setTimeout(sammeln, 150);
		};
		let rahmen = 0;
		const scrollen = () => {
			if (rahmen) return;
			// Neu messen: Die Abschnitte gleiten beim Scrollen ein Stück (Plakat-Bögen), die Bilder mit
			rahmen = requestAnimationFrame(() => {
				rahmen = 0;
				sammeln();
			});
		};
		sammeln();
		const groesse = new ResizeObserver(spaeter);
		groesse.observe(document.body);
		// Eigene Schilder ändern sich auch: Die zählen nicht, sonst rechnet es ohne Ende
		const aenderung = new MutationObserver((eintraege) => {
			if (eintraege.every((e) => wurzel?.contains(e.target))) return;
			spaeter();
		});
		aenderung.observe(document.body, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['alt', 'src', 'aria-label', 'aria-hidden', 'hidden']
		});
		window.addEventListener('scroll', scrollen, { passive: true });
		document.addEventListener('load', spaeter, true);
		return () => {
			clearTimeout(uhr);
			cancelAnimationFrame(rahmen);
			groesse.disconnect();
			aenderung.disconnect();
			window.removeEventListener('scroll', scrollen);
			document.removeEventListener('load', spaeter, true);
		};
	});

	function zumBody(el) {
		document.body.append(el);
		return () => el.remove();
	}
</script>

{#if einstellungen.alttexte}
	<div class="schilder" aria-hidden="true" bind:this={wurzel} {@attach zumBody}>
		<div class="ebene" style:transform="translate({-versatz.x}px, {-versatz.y}px)">
			{#each schilder as s, i (i)}
				<p
					class="schild {s.art}"
					style:left="{s.x}px"
					style:top="{s.y}px"
					style:max-width="{s.breite}px"
				>
					{s.text}
				</p>
			{/each}
		</div>
	</div>
{/if}

<style>
	.schilder {
		position: fixed;
		inset: 0;
		z-index: 54;
		overflow: hidden;
		pointer-events: none;
	}
	.ebene {
		position: absolute;
		inset: 0 auto auto 0;
	}
	.schild {
		position: absolute;
		/* max-content bis zur Bildbreite: sonst wird das Schild in der leeren Ebene ganz schmal */
		width: max-content;
		margin: 0;
		padding: 0.3rem 0.6rem;
		border-radius: var(--radius-s);
		border: 2px solid #f2c14e;
		background: #0c0a09;
		color: #ffffff;
		font-family: var(--font-sans);
		font-size: 0.85rem;
		font-weight: 700;
		line-height: 1.35;
		box-shadow: 0 4px 14px rgb(0 0 0 / 0.35);
		overflow-wrap: anywhere;
		forced-color-adjust: none;
	}
	.schild.deko {
		border-style: dashed;
		border-color: #c8c8ea;
	}
	.schild.fehlt {
		border-color: #ff9b9b;
		background: #6b0f0a;
	}
	@media (forced-colors: active) {
		.schild {
			border-color: CanvasText;
			background: Canvas;
			color: CanvasText;
		}
	}
</style>
