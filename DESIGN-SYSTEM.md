# Muskel-Quartett: Design-System v2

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
| Akzent | `--accent` #0d5c75 (hell) / #6cc3dd (dunkel), `--accent-soft`, `--on-accent` |
| Fachfarben | `--muscle`, `--bone`, `--nerve` (je mit `-soft`), 3D: `--m3d`, `--b3d`, `--lb*` |
| Rückmeldung | `--ok`, `--bad` (je mit `-soft`) |
| Schrift | Spectral (Namen, Überschriften), IBM Plex Sans (Text), IBM Plex Mono (Zahlen) |

## Komponenten
| Komponente | Varianten / Zustände | Hinweise |
|---|---|---|
| Navigation | unten (unter 900 px), oben (ab 900 px); aktiv mit Akzent | `role=tablist`, Icon plus Text |
| Regionswahl | segmentiert, 4 Regionen | aktiv = Akzentfüllung |
| Chip | aus / an | an = Akzentfüllung, 40 px hoch |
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
Fokusring in Akzentfarbe, `aria-selected`/`aria-pressed` an Tabs und Chips, `prefers-reduced-motion`, Hell- und Dunkelmodus. Kontraste der Akzentfarbe: hell ca. 7:1 auf Weiß, dunkel ca. 8:1 auf Dunkelgrau (rechnerisch geschätzt, nicht mit Werkzeug geprüft).

## Offen
Ähnliche Apps wurden nur grob recherchiert (siehe Verlauf). Nicht umgesetzt: Selbstbewertung im Anki-Stil ("nochmal / gewusst"), eigene Quiz-Sets nach Art von Kenhub.
