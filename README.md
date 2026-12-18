# Finsternis-Forscher 3D

3D-Fassung des Finsternis-Forschers für Schüler mit [three.js](https://threejs.org). Läuft komplett im Browser und nach dem ersten Öffnen auch offline. Zum Ausprobieren genügt ein Doppelklick auf `index.html`.

## Auf GitHub Pages veröffentlichen

1. Ein neues Repository anlegen, z. B. `forscher3d`.
2. Alle Dateien hochladen, auch die Ordner `vendor` und `icons`.
3. *Settings → Pages*: Branch `main`, Ordner `/ (root)`, speichern.

Nach einer Änderung in `sw.js` die Nummer erhöhen (`forscher3d-v1` → `forscher3d-v2`).

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die App |
| `vendor/three.min.js` | three.js r187 (MIT-Lizenz) |
| `vendor/karten.js` | Erd- und Mondkarte, NASA (gemeinfrei) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline-Betrieb und Installation |
