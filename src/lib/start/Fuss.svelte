<!--
  Fußzeile: der Satz vom Anfang ganz groß (atmet beim Scrollen), Logo, Erklärung zur Barrierefreiheit,
  Projekt-Links und Quellen. Die Quellen heißen auf Englisch, darum lang="en" (WCAG 3.1.2).
-->
<script>
	import { resolve } from '$app/paths';
	import { projekt } from '#lib/projekt.js';
	import { t, sprache, monatJahr } from '#lib/i18n';
	import { einstellungen } from '#lib/zugang/einstellungen.svelte.js';
	import BrailleFeld from '#lib/zugang/BrailleFeld.svelte';
	import Logo from '#lib/zugang/Logo.svelte';

	const zeilen = t('held.zeilen').map((z) => z.join(' '));
	const monat = monatJahr(projekt.monat);

	/** Scroll-gekoppelt: je weiter der Satz im Bild ist, desto breiter werden die Zeilen. */
	function atmen(el) {
		if (!einstellungen.bewegungErlaubt) return;
		const teile = [...el.querySelectorAll('.zeile')];
		let rahmen = 0;
		const rechnen = () => {
			rahmen = 0;
			if (!einstellungen.bewegungErlaubt) {
				teile.forEach((z) => (z.style.fontStretch = ''));
				return;
			}
			const r = el.getBoundingClientRect();
			const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85)));
			teile.forEach((z, i) => {
				const q = Math.min(1, Math.max(0, p * 1.5 - i * 0.22));
				z.style.fontStretch = `${55 + 75 * (1 - (1 - q) ** 3)}%`;
			});
		};
		const scrollen = () => {
			if (!rahmen) rahmen = requestAnimationFrame(rechnen);
		};
		rechnen();
		window.addEventListener('scroll', scrollen, { passive: true });
		return () => {
			cancelAnimationFrame(rahmen);
			window.removeEventListener('scroll', scrollen);
		};
	}

	const quellen = [
		{ url: 'https://www.w3.org/WAI/WCAG22/quickref/', text: 'WCAG 2.2 Quick Reference' },
		{ url: 'https://www.w3.org/WAI/ARIA/apg/', text: 'ARIA Authoring Practices Guide' },
		{ url: 'https://webaim.org/projects/million/', text: 'WebAIM Million 2026' },
		{ url: 'https://svelte.dev/docs/kit/accessibility', text: 'SvelteKit: Accessibility' },
		{ url: 'https://www.deceptive.design/', text: 'Deceptive Design' }
	];
</script>

<footer class="feld-blau bogen relative isolate overflow-hidden">
	<BrailleFeld satz={t('held.braille')} sprache={sprache()} />
	<div class="mx-auto max-w-[96rem] px-5 pt-24 pb-10 sm:px-8">
		<!-- Der Satz vom Anfang, ganz groß. Für Screenreader steht er schon als h1 oben. -->
		<p
			class="schluss"
			aria-hidden="true"
			style:--zeichen={Math.max(...zeilen.map((z) => z.length))}
			{@attach atmen}
		>
			{#each zeilen as zeile, i (i)}<span class="zeile">{zeile}</span>{/each}
		</p>

		<div class="mt-16 flex flex-wrap items-center gap-4">
			<Logo groesse="3.4rem" />
			<p>
				<span class="wortmarke block">punkto</span>
				<span class="block text-text-leise">{t('fuss.marke')}</span>
			</p>
			<p class="signatur ml-auto" lang="en">by {projekt.autor}</p>
		</div>

		<div class="mt-10 grid gap-12 border-t border-white/40 pt-12 lg:grid-cols-[1.4fr_1fr_1fr]">
			<section aria-labelledby="erklaerung-titel">
				<h2 id="erklaerung-titel" class="text-2xl font-extrabold">{t('fuss.erklaerungTitel')}</h2>
				<p class="mt-3 max-w-[55ch] text-lg">
					{t('fuss.erklaerung')}
					<a href="#kontakt" class="font-bold underline underline-offset-4">
						{t('fuss.erklaerungLink')}
					</a>.
				</p>
			</section>
			<nav aria-labelledby="projekt-titel">
				<h2 id="projekt-titel" class="text-2xl font-extrabold">{t('fuss.projektTitel')}</h2>
				<ul class="mt-3 space-y-1 text-lg">
					<li>
						<a
							href={resolve('/vorher')}
							hreflang={sprache() === 'de' ? undefined : 'de'}
							class="inline-block py-1 underline underline-offset-4"
						>
							{t('fuss.vorher')}
						</a>
					</li>
					<li>
						<a
							href={resolve('/nachher')}
							hreflang={sprache() === 'de' ? undefined : 'de'}
							class="inline-block py-1 underline underline-offset-4"
						>
							{t('fuss.nachher')}
						</a>
					</li>
				</ul>
			</nav>
			<section aria-labelledby="quellen-titel">
				<h2 id="quellen-titel" class="text-2xl font-extrabold">{t('fuss.quellenTitel')}</h2>
				<ul class="mt-3 space-y-1 text-lg">
					{#each quellen as q (q.url)}
						<li>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- externe Links -->
							<a
								href={q.url}
								hreflang="en"
								lang={sprache() === 'en' ? undefined : 'en'}
								class="inline-block py-1 underline underline-offset-4"
							>
								{q.text}
							</a>
						</li>
					{/each}
				</ul>
			</section>
		</div>
		<p class="mt-14 border-t-2 border-white/40 pt-6">
			{t('fuss.credits', { autor: projekt.autor, datum: monat })}
		</p>
	</div>
</footer>

<style>
	.wortmarke {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: 2rem;
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.signatur {
		font-family: var(--font-plakat);
		font-weight: 800;
		font-size: clamp(1.8rem, 4vw, 3rem);
		color: var(--color-akzent);
	}
	.schluss {
		font-family: var(--font-plakat);
		font-weight: 700;
		/* So groß wie möglich, aber die längste Zeile passt immer (auch "everyone.") */
		font-size: max(2.2rem, min(15rem, 14vw, calc(90vw / (var(--zeichen) * 0.82))));
		letter-spacing: -0.02em;
		line-height: 0.86;
	}
	.zeile {
		display: block;
		overflow-wrap: anywhere;
	}
</style>
