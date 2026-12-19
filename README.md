# Muskel-Quartett

![Muskel-Quartett: Anatomie spielend lernen](assets/cover-landscape.png)

_Cover: Render des 3D-Modells der App. 3D-Modelle: BodyParts3D © DBCLS (CC BY 4.0) und Z-Anatomy (CC BY-SA 4.0); das Cover steht entsprechend unter CC BY-SA 4.0._

Anatomie-Lernspiel für die Vorklinik: Muskeln, Knochen, Gefäße, Nerven, Organe, Gehirn und Durchtrittsstellen im 3D-Atlas, dazu ein Quiz mit Wiederholung nach Lernkurve. Die Web-App läuft nach dem ersten Öffnen komplett offline (Service Worker) und lässt sich auf iPhone, iPad und am Mac installieren.

## Aufbau
- `docs/` – die fertige Web-App, die GitHub Pages ausliefert (Seite, Service Worker, Manifest, Symbole, Three.js, Schriften, Modelldaten).
- `build/src/` – Stand des Claude-Artifacts (Seite und Daten), aus dem die App gebaut wird.
- `build/tools/make_app.py` – baut `docs/` aus `build/src/`: Binärdaten statt Base64, lokale Bibliotheken und Schriften, Offline-Unterstützung, Sicherung des Lernstands.
- `build/tools/*.py` (übrige) – Nachbau der Rumpfdaten aus Z-Anatomy (Pars cervicis des M. spinalis, Sehnenplatten der Bauchwand).

## Update
1. Neue Fassung der Artifact-Seite nach `build/src/index.html` legen (bei Datenänderungen auch die JSON- und Datenteile).
2. `python3 build/tools/make_app.py` ausführen. Die Cache-Version im Service Worker ergibt sich automatisch aus den Inhalten.
3. Committen und pushen. Installierte Apps holen das Update beim nächsten Start mit Internet.

## Quellen und Lizenzen
3D-Modelle: BodyParts3D (CC BY 4.0) und Z-Anatomy (CC BY-SA 4.0); Three.js (MIT); Schriften Barlow Condensed, Spectral, IBM Plex Sans, IBM Plex Mono (SIL Open Font License). Inhaltliche Quellen stehen in der App im Tab „Quellen“.
