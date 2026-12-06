# Punkto: Studio für barrierefreies Web

**by Suisa Shehi**

Die Website hat zwei Teile:

1. **Startseite von Punkto** (`/`, `/en`, `/sq`, `/fr`): Punkto ist das Studio für barrierefreies Web von Suisa Shehi. Die Seite erklärt Barrierefreiheit in einfacher Sprache und lässt sie erleben. Design aus UI UX Pro Max: Editorial mit klaren Kanten, Tinte und Licht-Gold, erzählt in Kapiteln.
2. **Kino-Labor** (`/vorher`, `/nachher`): ein erfundenes Beispiel-Kino in zwei Versionen, dazu Werkzeuge zum Selbst-Testen. Das Labor ist auf Deutsch.

## Das Design (UI UX Pro Max)

Das Design-System kommt aus dem Plugin UI UX Pro Max und liegt in `design-system/punkto/MASTER.md`. Unsere Anpassungen stehen in `design-system/punkto/pages/startseite.md`.

- **Muster:** Scroll-Storytelling. Die Seite erzählt in Kapiteln: Start, das Problem (Reparatur, Zahlen), selbst erleben (Simulator, Parcours, Manifest), die Lösung (Kontrast, Prinzipien, Spielwiese, Check) und am Ende der Kontakt.
- **Stil:** Editorial mit klaren Kanten (keine Rundungen außer bei Kreisen), große Blöcke, ein feines Raster aus vier Spalten-Linien.
- **Farben:** Tinte `#0C0A09`, Stein `#292524`, Papier `#FAFAF9`, Licht-Gold `#F2C14E`, Goldfeld `#EDBD4E`, Gold als Text `#6E4604`. Jede Textfarbe hat mindestens 7:1.
- **Schrift:** Syne für große Überschriften, Plus Jakarta Sans für Text und Bedienung, JetBrains Mono für Code und Zahlen. Im Cockpit gibt es die Lese-Schrift Atkinson Hyperlegible (Braille Institute) und die Legasthenie-Schrift OpenDyslexic. Alle Schriften liegen im Projekt, nichts lädt von Google.
- **Die Idee:** Licht. Barrieren machen eine Seite dunkel und eng, Barrierefreiheit macht sie hell. Darum ist Gold bei uns Licht: Fokus-Ring, Lichtkegel, Licht-Welle, Lichtpunkte.

## Die Marke

- **Name:** Punkto kommt von "Punkt". In der Brailleschrift sind sechs Punkte ein Buchstabe. Beim Fokus zeigt ein Punkt, wo man gerade ist.
- **Logo** (`src/lib/zugang/Logo.svelte`): eine Braille-Zelle mit dem Buchstaben "p" (Punkt 1, 2, 3 und 4): goldene Lichtpunkte auf Tinte, umrahmt vom goldenen Fokus-Ring mit klaren Kanten. Im Kopf, im Startbereich (die Punkte tauchen nacheinander auf), im Studio, im Kontakt und in der Fußzeile.
- **Favicon:** dasselbe Zeichen als SVG direkt in `src/app.html` (data-URI, kein Extra-Datei-Aufruf). Tinte und Gold, gut sichtbar auf hellen und dunklen Tabs.
- **Tab-Titel:** "Punkto | Studio für barrierefreies Web", in jeder Sprache übersetzt, dazu Beschreibung, `author` und `hreflang`-Links.
- **Credits:** "by Suisa Shehi" steht groß im Studio ("Wer dahinter steht") und in der Fußzeile. Der Name kommt aus `src/lib/projekt.js`.
- **Ehrlich:** kein ausgedachtes Team, keine erfundenen Kundenstimmen. Das Anfrage-Formular sagt offen, dass es noch nichts verschickt.

## Was die Startseite kann

- **Vier Sprachen (Deutsch, Englisch, Albanisch, Französisch):** Sprachwahl im Kopf (DE, EN, SQ, FR). Jede Sprache hat eine eigene Adresse und wird beim Bauen fertig erzeugt. `<html lang>` stimmt schon im HTML (WCAG 3.1.1). Übersetzt sind alle Texte, Tasten, Dialoge, ARIA-Namen, Ansagen, Zahlen (95,9 oder 95.9), Datum, Braille-Satz (Albanisch mit eigenen Zellen für ë, gj, th ...) und die Vorlese-Stimme. Hat ein Gerät keine albanische Stimme (zum Beispiel Chrome am Mac), spricht die eingebaute eSpeak NG (WebAssembly, nur Albanisch, 1,5 MB, wird erst bei Bedarf geladen). So liest nie eine englische Stimme albanischen Text. Nach dem Wechsel bleibt man an derselben Stelle, der Fokus liegt wieder auf der Sprachwahl. Zitate und Quellen in anderer Sprache haben ihr eigenes `lang`.
- **Erlebe es selbst:** ein Simulator für Sehschwäche, Protanopie, Deuteranopie, Tritanopie, Tunnelblick, Makuladegeneration, Legasthenie (Buchstabentanz) und Zittern an einer kleinen Ticket-Seite. Der **Suisa Shehi Accessibility Shield** lässt die Einschränkung an und macht nur die Seite besser. Beim Zittern zählt die Seite Treffer und Daneben. Mit der Tastatur trifft man immer.
- **Kontrast-Checker:** eigene Farben per Farbwähler oder Hex-Code. Live-Vorschau von Text und Taste, große AA- und AAA-Abzeichen, 5 Prüfungen mit Symbol und Wort. Fällt eine Stufe durch, schlägt der Checker eine ähnliche Farbe vor, die besteht.
- **Selbst-Check mit Score:** 13 Punkte nach den 4 Prinzipien zum Abhaken, jeder mit "So testest du es". Der Score (0 bis 100) zählt live mit und bleibt gespeichert. Dazu ein **automatischer Schnelltest** mit 10 Regeln: für diese Seite oder für eigenen HTML-Code (wird nur im Browser geprüft, nichts wird verschickt).
- **Parcours "Schaffst du das?":** sechs kleine Aufgaben aus dem Alltag im Web (blasser Gutscheincode, Textwand, verstecktes Menü, Rätsel-Formular, Zoom 400 % und Zeitlimit). Beim Zoom ist der Shop wirklich vergrößert (CSS `zoom`): Mit Barrieren hat er eine feste Breite, man scrollt seitwärts und ein klebender Balken verdeckt ein Drittel. Mit Licht ordnet er sich in eine Spalte. Beim Zeitlimit läuft mit Barrieren nach 25 Sekunden die Sitzung ab und alles ist leer. Mit Licht gibt es kein Limit, die E-Mail tippt man nur einmal. Zuerst mit Barrieren, dann mit einem Klick "Licht an": Barrierefreiheit. Die Seite misst Zeit und Fehlversuche, zeigt den Vergleich und am Ende das Gesamt-Ergebnis. Wer mit der Tastatur nicht weiterkommt, kann aufgeben. Auch das zählt, denn genau das passiert vielen Menschen jeden Tag.
- **Manifest:** ein Text über Teilhabe und Selbstbestimmung. Beim Scrollen bleibt er stehen und wird Wort für Wort hell, die wichtigsten Wörter leuchten golden. Für Screenreader steht er als ganzer Absatz da.
- **Komponenten-Spielwiese:** Taste, Formular mit Fehler, Dialog und Akkordeon als echte, bedienbare Bausteine. Je 5 WCAG-Regeln lassen sich einzeln aus- und anschalten. Darunter steht live, was ein Screenreader weiß (Rolle, Name mit Herkunft, Zustand, Beschreibung, mit Tab erreichbar oder nicht), zum Anhören, und der echte HTML-Code, direkt aus der Seite gelesen.
- **Screenreader-Simulator** (Taste R, Cockpit, Befehle oder "Erlebe es selbst"): Der Bildschirm wird schwarz (Bildschirmvorhang wie bei VoiceOver und NVDA). Eine Stimme sagt bei jedem Fokus Name, Rolle und Zustand. Schnelltasten wie bei NVDA: H Überschrift, D Bereich, K Link, Shift rückwärts, Pfeiltasten lesen weiter, Strg macht still, Escape beendet. Live-Bereiche liest er auch. Der Vorhang lässt sich abschalten, dann sieht man den Lesecursor.
- **Hörbares Diagramm:** Die 6 häufigsten Fehler kann man hören (Sonifikation, Web Audio): ein Ton pro Balken, hoch heißt viel. Ein echter Schieberegler spielt jeden Balken einzeln und sagt Name und Wert.
- **Schnellprofile im Cockpit:** Sehen, Lesen, Ruhe, Tastatur. Ein Klick schaltet mehrere Hilfen auf einmal, noch ein Klick schaltet sie aus (`aria-pressed`).
- **Stimme, Akzent und Tempo:** Stimmen nach Region sortiert (zum Beispiel Deutsch aus Deutschland, Österreich, Schweiz), Tempo als Schieberegler von 0,5× bis 2×. Auch direkt in der Vorlese-Leiste. Eine Änderung gilt sofort, eine Statuszeile sagt, was jetzt gilt.
- **Screenreader-Visualizer** (Cockpit oder Taste S): zeigt beim Tabben Name, Rolle und Zustand des Elements, so wie ein Screenreader sie vorliest, und zeichnet den Tab-Pfad mit Nummern auf die Seite.
- **Alt-Texte zeigen** (Cockpit oder Taste T): ein Schild mit dem Alt-Text an jedem Bild. Deko-Bilder und fehlende Alt-Texte sind markiert.
- **Befehls-Palette** (Strg K oder Cmd K): alle Abschnitte, Sprachen, Ansichten und Werkzeuge in einer Suche. ARIA-Combobox mit Pfeiltasten, Enter und Escape.
- **Projekt anfragen:** Formular im Dialog. Prüfung beim Verlassen eines Feldes und danach live beim Tippen, Fehlerliste mit Links beim Absenden, Ansagen für den Screenreader, Zeichenzähler, Fokus zurück beim Schließen.
- **Eine Seite wird gesund:** Scroll-Geschichte in 6 Schritten (19 bis 100 Punkte), auch mit "Zurück" und "Weiter".
- **Ruhiger Wechsel:** Jede Wahl im Cockpit gilt sofort und ohne Flackern. Alle Farben springen im selben Bild um, nichts hinkt hinterher, die ganze Seite blendet nicht über. Was man gerade bedient, bleibt unter der Maus, auch wenn die Schrift größer wird. Das Cockpit bleibt gleich breit. Beim Sprachwechsel bleibt man an derselben Stelle (SvelteKit 3: `data-sveltekit-reset="false"`) und nichts blendet ein zweites Mal ein. Ein eigener Test prüft jede Wahl (312 Prüfungen: Zustand, kein Überblenden, kein Blitzen in den Bildern, kein Ruckeln, bleibt unter dem Zeiger).
- **Erklärung zur Barrierefreiheit:** Aus dem Selbst-Check wird ein Entwurf. Offene Punkte stehen als bekannte Lücken drin (mit WCAG-Nummer), der Stand kommt als Vorschlag aus dem Score. Name, Adresse, E-Mail und Prüfart eintragen, die Vorschau rechnet live mit. Kopieren oder als Textdatei speichern, in allen 4 Sprachen. Nichts geht ins Netz. Ein Entwurf, kein Rechtsrat.
- **Zeiger:** Alles, was man klicken kann, zeigt die Hand (Tasten, Links, Tabs, Schalter, Labels, Auswahlfelder). Textfelder zeigen den Text-Strich, gesperrte Elemente "nicht erlaubt". Ein Test fährt jedes Element in allen Sprachen, Dialogen und Aufgaben an und prüft auch, dass nichts darüber liegt.
- **Barrierefreiheits-Cockpit** (Taste B oder oben rechts): Farbschema, Schriftgröße, Zeilenabstand, Buchstabenabstand, hoher Kontrast, Lese-Schrift (Atkinson Hyperlegible), Legasthenie-Schrift (OpenDyslexic), Animationen aus, Fokus-Modus, Fokus und Links hervorheben, Vorlesen mit Stimme, Tempo und Hörprobe, Leselineal, Farbsehen ausprobieren, Tastenkürzel. Gespeichert im localStorage, vor dem ersten Zeichnen angewendet, angesagt über `aria-live`.
- **Tastenkürzel** (? zeigt alle): B, V, R, L, F, S, T, D, K, A, + und -, dazu Strg K. Abschaltbar nach WCAG 2.1.4. Sie gelten nicht, während man in einem Feld schreibt.
- **Bewegung (nur transform und opacity, 60 FPS):** Blöcke schieben sich beim Scrollen übereinander, Karten gleiten gestaffelt herein, Überschriften steigen auf, Fortschrittsbalken oben. Dazu: Lichtpunkte im Start (Braille "p", mit Tiefe beim Scrollen), Lichtkegel, der in dunklen Feldern und auf Kacheln der Maus folgt, Feder-Magnet bei wichtigen Tasten, harter Schatten beim Zeigen, Licht-Welle beim Drücken (auch mit Tastatur), eine Lichtschiene, die unter den gewählten Tab gleitet, und ein goldener Licht-Punkt am Ende jeder großen Überschrift, der einmal aufglimmt (der Punkt aus "Punkto"). Ein Test prüft, dass alle Keyframes nur transform und opacity benutzen. Alles aus bei "reduzierte Bewegung" oder im Cockpit. Nichts blinkt.
- Dazu: Bento-Grids, Zählwerk, Braille-Feld, Tab-Tour, 4 Prinzipien als Tabs, Hörbeispiel mit Untertiteln, Fragen als Akkordeon, Glossar, Sprunglinks, Hell und Dunkel.
- **Geprüft** in allen 4 Sprachen, hell, dunkel und mit hohem Kontrast: axe-core 0 Verstöße (auch mit offenen Dialogen, Formularfehlern, allen Simulator-Zuständen, allen Aufgaben vom Parcours, der Spielwiese, den Schnellprofilen und dem Screenreader-Simulator), Tastatur ohne Falle, Fokus immer sichtbar, kein seitliches Scrollen bei 320 px, Textabstände nach WCAG 1.4.12, keine Animation bei "reduzierte Bewegung", Windows-Kontrastdesign, keine JS-Fehler, keine fehlenden Übersetzungen. Ein Test mit echten Screenreader-Nutzern steht noch aus.

## Übersetzungen

Alle Texte der Startseite stehen in `src/lib/i18n/de.js`, `en.js`, `sq.js` und `fr.js`. Alle vier Dateien haben genau dieselben Schlüssel. So prüft man das:

```
node tools/i18n-pruefen.mjs
```

Das Skript meldet fehlende Schlüssel, falsche Listenlängen, falsche Platzhalter wie `{n}` und Gedankenstriche. Eine neue Sprache: Datei kopieren, übersetzen, in `src/lib/i18n/index.js` und `src/params.js` eintragen.

## Das Kino-Labor

Ein Kino, zwei Versionen.

- **Vorher** sieht gut aus und funktioniert mit der Maus. Für Menschen mit Screenreader, mit Tastatur, mit Sehschwäche oder mit zitternder Hand funktioniert fast nichts. Dazu kommen Dark Patterns an der Kasse.
- **Nachher** hat dasselbe Design und hält die WCAG 2.2 auf Stufe AA ein.

Dazu gibt es ein **Labor**: eine schwebende Werkzeugleiste, mit der man die Seite so erlebt, wie andere Menschen sie erleben.

Design: "Kinosaal bei Nacht". Dunkel und filmisch, mit Leuchttafel und Glühbirnen, Lichtkegel vom Projektor, 3D-Sitzplan und einem Ticket als Kassenzettel. Jede Bewegung ist kürzer als 5 Sekunden und fällt bei "reduzierte Bewegung" ganz weg. Die Startseite hat einen Vorher/Nachher-Schieberegler (ein normales `<input type="range">`, darum auch mit Tastatur bedienbar). Beim Wechsel zwischen den Seiten blendet die View Transitions API weich über.

## Das Labor

| Werkzeug     | Was es macht                                                                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prüfbericht  | Eigener Checker mit 15 Regeln aus WCAG 2.2. Punkte von 0 bis 100 wie bei Lighthouse. Prüft bei jeder Änderung im DOM neu. "Zeigen" markiert das Element auf der Seite.                       |
| Screenreader | Baut eine vereinfachte Version vom Accessibility Tree (Name, Rolle, Zustand) und liest sie mit der Web Speech API laut vor. Filter für Überschriften, Landmarks, Links, Formular und Bilder. |
| Sehen        | Simuliert Protanopie, Deuteranopie, Tritanopie, Achromatopsie (SVG-Farbmatrizen nach Machado 2009), Unschärfe, Grauen Star und Tunnelblick.                                                  |
| Vorhang      | Bildschirmvorhang wie bei VoiceOver: Alles wird schwarz. Bei jedem Fokus spricht der Browser Name, Rolle und Zustand und zeigt sie als Untertitel. So bucht man "blind".                     |
| Tastatur     | Sperrt die Maus.                                                                                                                                                                             |
| Tab-Weg      | Zeichnet den Weg der Tab-Taste und markiert alles, was nur mit der Maus geht.                                                                                                                |
| Hinweise     | Erklärt jedes Problem direkt an seiner Stelle. In der Nachher-Version steht dort die Lösung.                                                                                                 |

Ergebnis vom Prüfbericht: **Vorher 19 Punkte, Nachher 100 Punkte.**

## Was in der Nachher-Version gelöst ist

| Problem vorher                | Lösung nachher                                            | WCAG         |
| ----------------------------- | --------------------------------------------------------- | ------------ |
| Bilder ohne `alt`             | kurze Alt-Texte, Deko mit `aria-hidden`                   | 1.1.1        |
| Leuchttafel wird buchstabiert | Tafel `aria-hidden`, Satz als `sr-only`                   | 1.3.1        |
| nur `<div>`, keine Landmarks  | `header`, `nav`, `main`, `footer`                         | 1.3.1        |
| keine echten Überschriften    | ein `h1`, dann `h2` und `h3`                              | 1.3.1, 2.4.6 |
| Sitzplan nur mit Farbe        | Form, Muster, Häkchen und X                               | 1.4.1        |
| hellgrauer Text               | jede Farbe mindestens 4.5:1                               | 1.4.3        |
| Text als Bild                 | echter HTML-Text                                          | 1.4.5        |
| `<div onclick>`               | `<button>` und `<a href>`                                 | 2.1.1        |
| Laufschrift und Blinken       | keine Endlos-Animation                                    | 2.2.2        |
| kein Sprunglink               | "Zum Inhalt springen"                                     | 2.4.1        |
| Seitentitel "Home"            | sprechender `<title>`                                     | 2.4.2        |
| `tabindex="1"`                | keine positiven tabindex                                  | 2.4.3        |
| "mehr..." und "hier"          | Linktexte mit Ziel                                        | 2.4.4        |
| `outline: none`               | eigener Fokus-Ring mit `:focus-visible`                   | 2.4.7        |
| Glühbirnen blinken endlos     | gehen beim Laden einmal an, unter 5 Sekunden              | 2.2.2        |
| Sitze 16 x 16 px              | 32 x 32 px                                                | 2.5.8        |
| nur Platzhalter               | `<label>`, `autocomplete`                                 | 1.3.5, 3.3.2 |
| Fehler nur als roter Rand     | Fehlerliste mit Links, `aria-invalid`, `aria-describedby` | 3.3.1, 3.3.3 |
| 60 Tab-Stopps im Sitzplan     | ARIA-Grid mit roving tabindex: 1 Tab-Stopp, Pfeiltasten   | 4.1.2        |

Dark Patterns, die vorher drin sind und nachher fehlen: falscher Countdown, angehakte Extras, versteckte Servicegebühr, Confirmshaming, Cookie-Banner ohne "Ablehnen", Stornieren nur per Brief.

## Starten

Node.js 22 oder neuer.

```
npm install
npm run dev
```

Dann `http://localhost:5173` öffnen.

Prüfen und bauen:

```
npm run lint
npm run build
npm run preview
```

In der Vorher-Version sind die absichtlichen Svelte-Warnungen mit `svelte-ignore` ausgeschaltet und kommentiert.

## Online stellen mit Vercel

1. Projekt auf GitHub hochladen.
2. Auf vercel.com "Add New Project" wählen und das Repository importieren.
3. Vercel erkennt SvelteKit selbst. Einfach "Deploy" drücken.

Das Projekt nutzt `@sveltejs/adapter-static`. Jede Seite wird als fertiges HTML gebaut, ein Server ist nicht nötig.

## Aufbau

```
tools/
  i18n-pruefen.mjs            prüft die vier Wörterbücher
src/
  app.html                    lang, Favicon, Cockpit-Werte vor dem ersten Zeichnen
  hooks.server.js             setzt <html lang="..."> für jede Sprache
  params.js                   erlaubte Sprachen in der Adresse (en, sq, fr)
  routes/
    [[lang=sprache]]/         Startseite in 4 Sprachen: /, /en, /sq, /fr
    (labor)/+layout.svelte    Bühne + Werkzeugleiste für alle Labor-Seiten
    (labor)/vorher/           das kaputte Kino
    (labor)/nachher/          das barrierefreie Kino
  lib/
    i18n/                     Wörterbücher de, en, sq, fr, t(), Zahlen, Datum und Braille
    start/                    Abschnitte der Startseite (Held, Erleben, KontrastChecker,
                              Check, Studio, AnfrageDialog, Sprachwahl ...)
      schnelltest.js          die 10 Regeln des automatischen Schnelltests
      Spielwiese.svelte       Komponenten-Spielwiese mit Regeln und Screenreader-Tafel
    spielwiese/               die 4 Bausteine (Taste, Formular, Dialog, Akkordeon), htmlCode.js
    zugang/                   Logo, Cockpit, Schalter, Ansagen, Vorlesen, Fokus-Modus,
                              Screenreader-Simulator, Stimme/Akzent, Tempo-Regler, beschreiben.js
    kino/vorher/              Komponenten mit Absicht voller Fehler
    kino/nachher/             dieselben Komponenten, barrierefrei
    labor/                    alle Werkzeuge
      regeln.js               die 15 Prüfregeln
      zugang.js               Rolle und Name berechnen (vereinfachtes accname)
      lesebaum.js             Lesemodus wie bei NVDA oder VoiceOver
      tastatur.js             Tab-Reihenfolge, "nur Maus"-Elemente
      farbe.js                Kontrast nach WCAG
      sprache.js              Sprachausgabe mit passender Stimme pro Sprache
      Vorhang.svelte          Bildschirmvorhang mit Untertiteln
    daten/                    Filme, Sitzplan, Preise, Texte der Hinweise
static/
  plakate/                    die vier Filmplakate als SVG
  bilder/                     Nacht-Panorama, Sitzreihen, Logo, Angebot
  vergleich/                  Bilder für den Vorher/Nachher-Regler
```

## Technik

- SvelteKit mit Svelte 5 (Runes: `$state`, `$derived`, `$effect`, `$props`, `$bindable`), nur JavaScript
- Tailwind CSS 4 mit eigenen Design-Tokens in `src/routes/layout.css`
- Schriften: Syne (Titel), Plus Jakarta Sans (Text), JetBrains Mono (Code), Big Shoulders im Kino. Im Cockpit: Atkinson Hyperlegible Next und Mono (vom Braille Institute für Menschen mit Sehschwäche) und OpenDyslexic
- Mehrsprachigkeit ohne Bibliothek: optionaler Adress-Parameter `[[lang=sprache]]`, alle Sprachen vorgerendert
- Keine externen Dienste, keine Cookies, keine Tracker

## Grenzen

Der Prüfbericht ist ein Hilfswerkzeug und ersetzt keinen echten Test. Er findet nur Fehler, die man automatisch erkennen kann. Ob ein Alt-Text sinnvoll ist oder ob man ein Formular versteht, prüft nur ein Mensch. Für echte Projekte: axe DevTools, Lighthouse, WAVE und vor allem Tests mit echten Screenreadern (NVDA, VoiceOver) und mit Menschen mit Behinderung.

## Quellen

- W3C WAI: https://www.w3.org/WAI/fundamentals/accessibility-intro/
- WCAG 2.2 Kurzreferenz: https://www.w3.org/WAI/WCAG22/quickref/
- ARIA Authoring Practices, Grid: https://www.w3.org/WAI/ARIA/apg/patterns/grid/
- Svelte Compiler-Warnungen: https://svelte.dev/docs/svelte/compiler-warnings
- SvelteKit Barrierefreiheit: https://svelte.dev/docs/kit/accessibility
- Nielsen Norman Group, 10 Heuristiken: https://www.nngroup.com/articles/ten-usability-heuristics/
- Deceptive Design: https://www.deceptive.design/
- WebAIM Million 2026: https://webaim.org/projects/million/
- Farbsimulation: Machado, Oliveira, Fernandes (2009), "A Physiologically-based Model for Simulation of Color Vision Deficiency"

Punkto, Kino Lumi und alle Filme sind erfunden.
