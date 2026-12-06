# FleetManager – Download-Seite

Öffentliche Download-Seite von FleetManager (oifach.digital), später die Website des Produkts.
Adresse: https://abduyild.github.io/fleetmanager-app/

- Die Downloads sind die **Veröffentlichungen (Releases) dieses Repos**: https://github.com/abduyild/fleetmanager-app/releases
  Die Seite verlinkt fest auf die jeweils neueste Veröffentlichung (`releases/latest/download/…`); die Dateinamen
  `FleetManager-windows-x64.zip`, `FleetManager-macos.zip` und `FleetManager-linux-x64.tar.gz` müssen daher gleich bleiben.
- Der Quelltext der App ist privat und liegt nicht hier.
- Die Seite ist reines HTML und CSS, selbst gehostete Schrift (Inter, SIL OFL, `fonts/OFL.txt`), keine externen Quellen,
  kein Tracking.
- `anleitung/index.html` leitet auf `#anleitung` der Startseite weiter, damit alte Links gültig bleiben.

## Bewusst ohne Service Worker – und `sw.js`

Die frühere Web-App dieser Adresse hat einen Service Worker unter `sw.js` (Scope `/fleetmanager-app/`) registriert und sich
damit zwischengespeichert. Die heutige Seite registriert keinen. Damit Besucher mit altem Zwischenspeicher trotzdem die neue
Seite sehen, liegt am selben Pfad ein Kill-Switch: Der Browser holt `sw.js` bei Besuchen erneut, der neue Worker übernimmt
sofort, löscht alle Caches, meldet sich ab und lädt offene Fenster einmal neu. Die Datei bitte nicht entfernen.
