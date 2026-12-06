<!--
  Steuerleiste beim Vorlesen: unten in der Mitte, solange vorgelesen wird.
  - Beim Start springt der Fokus auf "Pause". So geht Pause und Weiter direkt mit der Leertaste.
  - Escape beendet das Vorlesen. Danach kommt der Fokus dorthin zurück, wo er vorher war.
  - "Stimme und Tempo" klappt eine zweite Zeile auf: Stimme mit Akzent (Region) und ein Tempo-Regler.
    Eine Änderung gilt sofort: Der aktuelle Absatz beginnt neu. Die Statuszeile (role="status") sagt,
    was jetzt gilt, zum Beispiel "Stimme: Katja (Österreich). Tempo: 1,3×."
-->
<script>
	import { tick } from 'svelte';
	import { vorleser } from './vorleser.svelte.js';
	import { einstellungen } from './einstellungen.svelte.js';
	import { t, zahl } from '#lib/i18n';
	import StimmWahl from './StimmWahl.svelte';
	import TempoRegler from './TempoRegler.svelte';

	let mehr = $state(false);
	let status = $state('');
	let stimmName = '';
	let pauseTaste = $state();
	let leiste = $state();
	let vorher = null;

	$effect(() => {
		if (vorleser.laeuft) {
			vorher = document.activeElement;
			tick().then(() => pauseTaste?.focus());
		} else if (vorher) {
			const ziel = vorher;
			vorher = null;
			if (!document.activeElement || document.activeElement === document.body) {
				(ziel.isConnected ? ziel : document.querySelector('main'))?.focus?.();
			}
		}
	});

	function beenden() {
		const imBalken = leiste?.contains(document.activeElement);
		const ziel = vorher;
		vorleser.stopp();
		if (imBalken) (ziel?.isConnected ? ziel : document.querySelector('main'))?.focus?.();
	}

	function taste(e) {
		if (e.key === 'Escape') {
			e.preventDefault();
			beenden();
		}
	}

	/** Stimme oder Tempo geändert: sagen, was jetzt gilt, und den Absatz neu lesen */
	function geaendert(stimme) {
		if (stimme !== undefined) stimmName = stimme;
		status = t('vorlesen.status', {
			stimme: stimmName || t('cockpit.stimmeAuto'),
			tempo: `${zahl(Number(einstellungen.tempo), 1)}×`
		});
		vorleser.neuStarten();
	}
</script>

{#if vorleser.laeuft}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		bind:this={leiste}
		class="leiste feld-tusche"
		role="region"
		aria-label={t('vorlesen.region')}
		onkeydown={taste}
	>
		<p class="stand" aria-hidden="true">
			<span class="font-bold whitespace-nowrap tabular-nums">
				{vorleser.index + 1} / {vorleser.anzahl}
			</span>
			<span class="auszug">{vorleser.text}</span>
		</p>
		<div class="tasten">
			<button type="button" class="rund" onclick={() => vorleser.springen(-1)}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" /></svg>
				<span class="sr-only">{t('vorlesen.zurueck')}</span>
			</button>
			<button
				bind:this={pauseTaste}
				type="button"
				class="rund gross"
				onclick={() => vorleser.umschalten()}
			>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					{#if vorleser.pausiert}
						<path d="M8 5v14l11-7z" />
					{:else}
						<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
					{/if}
				</svg>
				<span class="sr-only">
					{vorleser.pausiert ? t('vorlesen.weiter') : t('vorlesen.pause')}
				</span>
			</button>
			<button type="button" class="rund" onclick={() => vorleser.springen(1)}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z" />
				</svg>
				<span class="sr-only">{t('vorlesen.vor')}</span>
			</button>
			<button
				type="button"
				class="rund"
				class:offen={mehr}
				aria-expanded={mehr}
				aria-controls="vorlesen-mehr"
				onclick={() => (mehr = !mehr)}
			>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path
						d="M4 7h9m4 0h3M4 17h3m4 0h9"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
					/>
					<circle cx="15" cy="7" r="2.4" fill="none" stroke="currentColor" stroke-width="2" />
					<circle cx="9" cy="17" r="2.4" fill="none" stroke="currentColor" stroke-width="2" />
				</svg>
				<span class="sr-only">{t('vorlesen.einstellungen')}</span>
			</button>
			<button type="button" class="rund" onclick={beenden}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z" /></svg>
				<span class="sr-only">{t('vorlesen.stopp')}</span>
			</button>
		</div>
		<div id="vorlesen-mehr" class="mehr" hidden={!mehr}>
			<StimmWahl klein onwahl={geaendert} />
			<TempoRegler klein onwahl={() => geaendert()} />
		</div>
		<p class="status" role="status">{status}</p>
	</div>
{/if}

<style>
	.leiste {
		position: fixed;
		left: 50%;
		bottom: calc(var(--unten-frei, 0px) + 1rem);
		z-index: 65;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1rem;
		width: min(40rem, calc(100vw - 1.5rem));
		padding: 0.7rem 0.8rem 0.7rem 1.3rem;
		border-radius: var(--radius-l);
		border: 1px solid var(--color-rand);
		box-shadow:
			0 1px 2px rgb(0 0 0 / 0.2),
			0 24px 60px -20px rgb(0 0 0 / 0.6);
		transform: translateX(-50%);
	}
	@media (prefers-reduced-motion: no-preference) {
		.leiste {
			animation: auftauchen 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
	}
	@keyframes auftauchen {
		from {
			opacity: 0;
			transform: translate(-50%, 1rem);
		}
	}
	.stand {
		flex: 1 1 12rem;
		display: flex;
		gap: 0.7rem;
		min-width: 0;
		font-size: 0.95rem;
	}
	.auszug {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		color: var(--color-text-leise);
	}
	.tasten {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}
	.rund {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		transition:
			background-color 0.2s,
			transform 0.2s;
	}
	.rund:hover {
		background: var(--color-akzent-zart);
	}
	.rund:active {
		transform: scale(0.94);
	}
	.rund.gross {
		width: 3.1rem;
		height: 3.1rem;
		background: var(--color-akzent);
		color: var(--color-auf-akzent);
	}
	.rund svg {
		width: 1.35rem;
		height: 1.35rem;
		fill: currentColor;
	}
	.rund.offen {
		background: var(--color-akzent-zart);
		box-shadow: inset 0 0 0 2px var(--color-akzent);
	}
	.mehr {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
		gap: 0.8rem 1.2rem;
		width: 100%;
		padding-top: 0.6rem;
		border-top: 1px solid var(--color-rand);
	}
	.mehr[hidden] {
		display: none;
	}
	@media (max-width: 560px) {
		.mehr {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.status {
		width: 100%;
		font-size: 0.9rem;
		color: var(--color-text-leise);
	}
	/* Leer: aus dem Fluss nehmen, aber nicht verstecken (sonst kündigt der Live-Bereich nichts an) */
	.status:empty {
		position: absolute;
	}
</style>
