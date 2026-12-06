<!--
  Die 4 Prinzipien der WCAG als Tabs (ARIA-Muster "Tabs" vom W3C).
  Tastatur: Pfeil links/rechts wechselt den Tab, Pos1 und Ende springen an den Anfang und das Ende.
  Nur der aktive Tab ist mit Tab erreichbar (roving tabindex). Danach geht es ins Panel.
-->
<script>
	import { tick } from 'svelte';
	import { enthuellen, lichtschiene } from '#lib/zugang/bewegung.js';
	import { t, zahl } from '#lib/i18n';
	import { kontrast, hexZuRgb } from '#lib/labor/farbe.js';
	import Titel from './Titel.svelte';

	// Drei Textfarben auf Weiß: durchgefallen, AA bestanden, AAA bestanden
	const PROBEN = [
		['#9a9aa8', 'AA'],
		['#5c5c7a', 'AA'],
		['#0c0a09', 'AAA']
	];

	// [id, Buchstabe, Name]: W/B/V/R auf Deutsch, P/O/U/R auf Englisch, P/U/C/R auf Französisch
	const tabs = $derived(t('prinzipien.tabs'));
	let aktiv = $state('wahrnehmbar');

	async function taste(e, index) {
		let neu = null;
		if (e.key === 'ArrowRight') neu = (index + 1) % tabs.length;
		if (e.key === 'ArrowLeft') neu = (index - 1 + tabs.length) % tabs.length;
		if (e.key === 'Home') neu = 0;
		if (e.key === 'End') neu = tabs.length - 1;
		if (neu === null) return;
		e.preventDefault();
		aktiv = tabs[neu][0];
		await tick();
		document.getElementById(`tab-${aktiv}`)?.focus();
	}
</script>

<!-- Kein Bogen: Der Abschnitt davor ist auch weiß. Eine feine Linie trennt die beiden. -->
<section id="prinzipien" class="feld-papier" aria-labelledby="prinzipien-titel">
	<div class="mx-auto max-w-[96rem] px-5 pb-24 sm:px-8 lg:pb-32">
		<div class="border-t border-rand-stark pt-16"></div>
		<h2 id="prinzipien-titel" class="abschnitt-titel max-w-[14ch]" {@attach enthuellen}>
			<Titel text={t('prinzipien.titel')} />
		</h2>
		<p class="vorspann">{t('prinzipien.vorspann')}</p>

		<div class="mt-14">
			<div
				role="tablist"
				aria-label={t('prinzipien.tablist')}
				class="grid grid-cols-2 gap-3 lg:grid-cols-4"
				{@attach lichtschiene}
			>
				{#each tabs as [id, buchstabe, name], i (id)}
					<button
						type="button"
						role="tab"
						id="tab-{id}"
						aria-selected={aktiv === id}
						aria-controls="panel-{id}"
						tabindex={aktiv === id ? 0 : -1}
						class="tab"
						onclick={() => (aktiv = id)}
						onkeydown={(e) => taste(e, i)}
					>
						<span class="buchstabe" aria-hidden="true">{buchstabe}</span>
						<span class="name">{name}</span>
					</button>
				{/each}
			</div>

			{#each tabs as [id] (id)}
				<div
					role="tabpanel"
					id="panel-{id}"
					aria-labelledby="tab-{id}"
					tabindex="0"
					hidden={aktiv !== id}
					class="panel"
				>
					<h3 class="panel-titel">{t(`prinzipien.${id}.titel`)}</h3>
					<p class="lesetext">{t(`prinzipien.${id}.text`)}</p>
					{#if id === 'wahrnehmbar'}
						<!-- Drei Beispiele mit ihrem Kontrast. Der Wert steht als Text daneben, nicht nur als Farbe. -->
						<ul class="proben mt-6">
							{#each PROBEN as [farbe, stufe] (farbe)}
								{@const wert = kontrast(hexZuRgb(farbe), [255, 255, 255])}
								<li style:--v={farbe}>
									<span class="probe" aria-hidden="true"></span>
									<span>{zahl(wert, 1)} : 1</span>
									<span class="urteil {wert >= 4.5 ? 'ja' : 'nein'}">
										{stufe}
										<span aria-hidden="true">{wert >= 4.5 ? '✓' : '✕'}</span>
										<span class="sr-only">
											{wert >= 4.5 ? t('kontrast.bestanden') : t('kontrast.nicht')}
										</span>
									</span>
								</li>
							{/each}
						</ul>
						<a href="#kontrast" class="taste voll mt-6">{t('prinzipien.wahrnehmbar.link')}</a>
					{:else if id === 'bedienbar'}
						<dl class="tasten mt-6">
							{#each t('prinzipien.bedienbar.tasten') as [keys, text], k (k)}
								<div>
									<dt>
										{#each keys as key, j (j)}{j > 0 ? (key === '→' ? ' ' : ' + ') : ''}<kbd>
												{key}
											</kbd>{/each}
									</dt>
									<dd>{text}</dd>
								</div>
							{/each}
						</dl>
					{:else if id === 'verstaendlich'}
						<div class="mt-6 grid gap-4 md:grid-cols-2">
							<figure class="vergleich-text">
								<figcaption class="marke schwer">{t('prinzipien.verstaendlich.schwer')}</figcaption>
								<p>{t('prinzipien.verstaendlich.schwerText')}</p>
							</figure>
							<figure class="vergleich-text">
								<figcaption class="marke leicht">{t('prinzipien.verstaendlich.leicht')}</figcaption>
								<p>{t('prinzipien.verstaendlich.leichtText')}</p>
							</figure>
						</div>
					{:else}
						<div class="mt-6 grid gap-4 md:grid-cols-2">
							<figure class="vergleich-text">
								<figcaption class="marke schwer">{t('prinzipien.robust.falsch')}</figcaption>
								<pre><code
										>&lt;div onclick={'{'}weiter}&gt;
  {t('prinzipien.robust.wort')}
&lt;/div&gt;</code
									></pre>
								<p class="mt-3">{t('prinzipien.robust.falschText')}</p>
							</figure>
							<figure class="vergleich-text">
								<figcaption class="marke leicht">{t('prinzipien.robust.richtig')}</figcaption>
								<pre><code
										>&lt;button type="submit"&gt;
  {t('prinzipien.robust.wort')}
&lt;/button&gt;</code
									></pre>
								<p class="mt-3">{t('prinzipien.robust.richtigText')}</p>
							</figure>
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.proben {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.proben li {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.5rem 1rem 0.5rem 0.5rem;
		border-radius: var(--radius-pille);
		border: 1px solid var(--color-rand-stark);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}
	/* Das Muster "Aa" als CSS-Inhalt: Der graue Text ist absichtlich zu schwach */
	.probe::before {
		content: 'Aa';
	}
	.probe {
		display: grid;
		place-items: center;
		width: 2.8rem;
		height: 2.8rem;
		border-radius: var(--radius-pille);
		background: #ffffff;
		color: var(--v);
		border: 1px solid var(--color-rand-stark);
		font-size: 1.2rem;
		font-weight: 700;
		forced-color-adjust: none;
	}
	.urteil {
		padding: 0.1rem 0.55rem;
		border-radius: var(--radius-pille);
		font-size: 0.85rem;
	}
	.urteil.ja {
		background: var(--color-erfolg);
		color: var(--color-grund);
	}
	.urteil.nein {
		border: 2px solid var(--color-warnung);
		color: var(--color-warnung);
	}
	/* Die Tabs: ein riesiger Buchstabe und der Name. Gewählt = Tusche-Fläche (nicht gelb, Gelb ist für den Fokus). */
	.tab {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		min-height: 9rem;
		padding: 1rem 1.2rem 1.1rem;
		border-radius: var(--radius-m);
		border: 1px solid var(--color-rand-stark);
		text-align: left;
		color: var(--color-text);
		transition:
			background-color 0.3s,
			color 0.3s;
	}
	.tab:hover {
		background: var(--color-akzent-zart);
	}
	.tab[aria-selected='true'] {
		background: var(--color-text);
		border-color: var(--color-text);
		color: var(--color-grund);
		box-shadow: var(--schatten-2);
	}
	.buchstabe {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(3.4rem, 7vw, 6rem);
		line-height: 0.8;
	}
	/* Der gewählte Buchstabe springt federnd ein Stück größer (nur transform) */
	.buchstabe {
		display: inline-block;
		transform-origin: left bottom;
	}
	@media (prefers-reduced-motion: no-preference) {
		.buchstabe {
			transition: transform 0.5s var(--feder);
		}
		.tab[aria-selected='true'] .buchstabe {
			transform: scale(1.14);
		}
	}
	.name {
		font-size: 1.15rem;
		font-weight: 800;
	}
	.panel {
		margin-top: 1rem;
		padding: 2rem 1.2rem 1.5rem;
		border-radius: var(--radius-l);
		background: var(--color-flaeche);
		border: 1px solid var(--color-rand);
		box-shadow: var(--schatten-1);
	}
	@media (min-width: 640px) {
		.panel {
			padding: 3rem 2.6rem 2.4rem;
		}
	}
	.panel-titel {
		font-family: var(--font-plakat);
		font-weight: 700;
		font-size: clamp(1.8rem, 3.6vw, 3rem);
		line-height: 1.02;
		max-width: 24ch;
	}
	.lesetext {
		margin-top: 1rem;
		max-width: 65ch;
		font-size: 1.2rem;
	}
	.tasten {
		display: grid;
		gap: 0.75rem;
	}
	@media (min-width: 768px) {
		.tasten {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
	.tasten div {
		padding: 1rem 1.2rem;
		border-radius: var(--radius-m);
		background: var(--color-grund);
		border: 2px solid var(--color-rand);
	}
	.tasten dd {
		margin-top: 0.4rem;
		color: var(--color-text-leise);
	}
	kbd {
		display: inline-block;
		min-width: 2.4rem;
		padding: 0.2rem 0.6rem;
		border-radius: 0.55rem;
		border: 1px solid var(--color-rand-stark);
		border-bottom-width: 4px;
		background: var(--color-grund);
		color: var(--color-text);
		font-family: var(--font-mono);
		font-weight: 700;
		text-align: center;
	}
	.vergleich-text {
		padding: 1.4rem;
		border-radius: var(--radius-m);
		background: var(--color-grund);
		border: 2px solid var(--color-rand);
		font-size: 1.1rem;
	}
	.marke {
		display: inline-block;
		margin-bottom: 0.8rem;
		padding: 0.15rem 0.8rem;
		border-radius: var(--radius-pille);
		font-weight: 800;
		font-size: 0.95rem;
	}
	.schwer {
		background: var(--color-warnung);
		color: var(--color-grund);
	}
	.leicht {
		background: var(--color-erfolg);
		color: var(--color-grund);
	}
	pre {
		padding: 1rem;
		border-radius: var(--radius-s);
		background: #0c0a09;
		color: #ffffff;
		font-family: var(--font-mono);
		font-size: 0.95rem;
		overflow-x: auto;
	}
</style>
