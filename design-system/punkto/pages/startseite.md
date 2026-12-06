# Startseite: Anpassungen zum Master

Diese Regeln gelten für die Startseite und gehen vor `MASTER.md`.

## Schrift

- Überschriften und Wortmarke: **Syne** (700 bis 800), eng gesetzt (-0.035 bis -0.05 em), nur ab etwa 24 Pixel.
  Statt Cormorant: Eine Serif mit Gold auf Schwarz sah zu sehr nach Vorlage aus. Syne hat eine eigene Stimme.
- Fließtext, Tasten, Formulare: **Plus Jakarta Sans** (400 bis 800). Offen, große x-Höhe, auch klein gut lesbar.
- Code, Zahlen, Tastenkürzel, Badges: **JetBrains Mono**. 0 und O, 1 und l sind klar verschieden.
- Lese-Schrift im Cockpit: **Atkinson Hyperlegible** (Braille Institute) für Text, Titel und Code.
  Legasthenie-Schrift: OpenDyslexic. Beide lädt der Browser erst, wenn man sie einschaltet.
- Alle Schriften liegen im Projekt (Fontsource), nicht bei Google: keine Anfrage an fremde Server (DSGVO).

## Farben

- Akzent als Text: `#6E4604` statt `#A16207`. `#A16207` hat auf Papier nur 4.7:1 (AA), wir wollen 7:1 (AAA).
  Der Kontrast-Checker startet mit `#A16207` auf `#FAFAF9` und zeigt genau diesen Vorschlag.
- Licht-Gold `#F2C14E` auf Tinte `#0C0A09`: 11.8:1. Gold ist bei uns Licht (Fokus, Lichtkegel, Welle).
- Vier Felder: Papier `#FAFAF9`, Goldfeld `#EDBD4E`, Stein `#292524`, Tinte `#0C0A09`. Dunkles Schema und hoher Kontrast in `src/routes/layout.css`.

## Stil

- Brutalism aus dem Master: klare Kanten (0 px), sichtbares Raster, große Blöcke.
- Nicht übernommen: "No smooth transitions (instant)". Wir haben Bewegung, aber nur mit transform und opacity
  und immer mit `prefers-reduced-motion` und dem Schalter im Cockpit.

## Bewegung

- Kein GSAP: Scroll-Effekte laufen mit CSS Scroll-Driven Animations oder mit einem einzigen CSS-Wert pro Bild.
  Das spart Code und läuft auf der Grafikkarte.
- Seitenwechsel: View Transitions API statt GSAP Flip.
- Höchstens ein klebender Abschnitt (Manifest), und nur wenn der Text ganz in den Bildschirm passt.
