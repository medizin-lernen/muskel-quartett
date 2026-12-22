# Muskel-Quartett: Design-System v4 "Präzision"

## Leitidee v4 "Präzision"
Ruhig, klar, hochwertig. Haarlinien statt Leuchteffekten, flache Flächen, ein Akzent (Cyan) nur für Aktives und Fortschritt. Zahlen in Barlow Condensed (tabellarisch), Fachnamen in Spectral (Serife), Bedienung in IBM Plex Sans. Die Wortmarke bleibt kursiv in Barlow Condensed und ist damit die einzige "sportliche" Geste, passend zu Cover und App-Symbol. Dunkel folgt dem System, ebenso Hell. Das Layout aus v2 ist unverändert.

## Prinzipien
1. **Modell zuerst.** Das 3D-Modell und die aktuelle Aufgabe sind ohne Scrollen sichtbar. Einstellungen sind eingeklappt.
2. **Eine Farbe, eine Bedeutung.** UI-Akzent (blaugrün) ist getrennt von Fachfarben (Muskel rot, Knochen elfenbein, Nerv gelb, Gefäß blau) und von Rückmeldung (richtig grün, falsch rot).
3. **Daumen-tauglich.** Navigation unten, Tippflächen mindestens 40 px (Hauptaktionen 44 px), "Weiter" bleibt über der Navigation.
4. **Offline wie online.** Keine externen Ressourcen, Schriften lokal.

## Tokens
| Gruppe | Token |
|---|---|
| Abstand | `--sp-1..6` = 4, 8, 12, 16, 24, 32 px |
| Radius | `--r-sm` 8, `--r-md` 12, `--r-lg` 18, `--r-pill` 999 |
| Schatten | `--shadow-1` (Karten), `--shadow-2` (schwebend) |
| Tippfläche | `--tap` 44 px, `--nav-h` 64 px |
| Akzent | `--accent` Cyan #22d3ee (dunkel) / #0a7487 (hell), `--accent-soft`, `--on-accent`; nur für Aktives, Auswahl, Fortschritt |
| Flächen | `--bg`, `--surface`, `--surface-2`, `--surface-3`, `--stage`, `--spot` (dezenter Spotlight-Verlauf der Bühne); Linien `--line`, `--line-strong` (Haarlinien) |
| Fachfarben | `--muscle`, `--bone`, `--nerve` (je mit `-soft`), 3D: `--m3d`, `--b3d`, `--lb*` |
| Rückmeldung | `--ok`, `--bad` (je mit `-soft`) |
| Schrift | Barlow Condensed 800 kursiv (`--f-brand`: nur Wortmarke), Barlow Condensed 600 (`--f-num`: Kennzahlen), Spectral (`--f-serif`: Muskelnamen, deutsche Namen), IBM Plex Sans (Bedienung, Beschriftungen), IBM Plex Mono (Zahlen im Atlas) |
| Bewegung | `ecg` (Puls im Kopf, einmal beim Laden), `pop` (richtige Antwort), `shake` (falsche), `rise` (Urteil). Keine Dauer-Animationen. Alles aus bei `prefers-reduced-motion`. |

## Reservierte Bedeutungsfarben (nie als Akzent verwenden)
Rot = Muskel, Arterie, falsch. Blau = nächstes Label, Vene. Orange = Wiederholen. Gelb = Nerv. Magenta = zuletzt aufgedeckt. Grün = richtig. Der Akzent Cyan liegt bewusst daneben, bleibt aber nahe am Blau der Vene; im Zweifel unterscheidet die Form (Pille/Knopf gegen Linie/Label).

## Cover
`assets/cover-landscape.png` (1200×630, README und Link-Vorschau) und `docs/cover-portrait.jpg` (1080×1920, Startbild der App, einmal je Sitzung, Tippen überspringt). Beide sind Renders des 3D-Modells der App und tragen die Quellenzeile (BodyParts3D CC BY 4.0, Z-Anatomy CC BY-SA 4.0).

## Komponenten
| Komponente | Varianten / Zustände | Hinweise |
|---|---|---|
| Kennzahlen | Level (Sechseck-Abzeichen + XP-Balken), XP, Combo (Akzentfarbe ab 3), Gekonnt | Haarlinien-Leiste, Zahlen tabellarisch |
| Navigation | unten (unter 900 px), oben (ab 900 px); aktiv mit Akzent | `role=tablist`, Icon plus Text |
| Regionswahl | segmentiert, 4 Regionen | aktiv = Akzent-Tönung mit Rand |
| Chip | aus / an | an = Akzent-Tönung mit Akzent-Rand, 40 px hoch |
| Button | primär, ghost, `tbtn` (Werkzeug) | primär 44 px |
| Auswahl-Block | eingeklappt mit Zusammenfassung / offen | `details`, Zusammenfassung z. B. "6 von 6 Regionen · 8 Abfragearten" |
| Antwortoption | Standard, richtig, falsch, gesperrt | 52 px, Tasten 1–4 nur mit Maus sichtbar |
| Modell-Leiste | Pillen, horizontal scrollbar | Hinweistext nur in der Ich-Sicht |
| Atlas-Label | zugedeckt, aufgedeckt, nächste (blau, gestrichelt), Wiederholen (orange) | |
| Steckbrief | Ursprung, Ansatz, Innervation, Funktion, Name | farbiger linker Rand je Art |

## Muster
- **Atlas:** Set wählen, danach Ergebnis (zuletzt aufgedeckt) direkt darunter, Werkzeuge (alle aufdecken, mischen, Solo) darunter.
- **Quiz:** Modell, Frage, Optionen. Nach der Antwort scrollt die Rückmeldung ins Bild, "Weiter" haftet unten.
- **Desktop (ab 900 px):** Modell links und beim Scrollen stehend, Aufgaben rechts.

## Barrierefreiheit
Fokusring in Akzentfarbe, `aria-selected`/`aria-pressed` an Tabs und Chips, `prefers-reduced-motion`, Hell- und Dunkelmodus. Kontraste der Akzentfarbe wurden nur geschätzt, nicht mit einem Werkzeug geprüft.

## Offen
Ähnliche Apps wurden nur grob recherchiert (siehe Verlauf). Nicht umgesetzt: Selbstbewertung im Anki-Stil ("nochmal / gewusst"), eigene Quiz-Sets nach Art von Kenhub.
