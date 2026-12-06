# US-009 – Cloud-Deployment

## User Story

Als Benutzer möchte ich die Müll-App über das Internet aufrufen können, damit ich auch außerhalb meines Heimnetzwerks auf meine Abfuhrtermine zugreifen kann.

## Technische Umsetzung

- Frontend-Dateien in den Ordner `public` verschoben.
- Frontend über Express Static bereitgestellt.
- Relative API-Adressen eingeführt.
- Dynamische Port-Konfiguration implementiert.
- Startbefehl `npm start` konfiguriert.
- GitHub-Repository mit Render verbunden.
- Node.js 24 als Runtime-Anforderung definiert.
- Abhängigkeiten aktualisiert.
- `node_modules` aus der Git-Versionsverwaltung entfernt.
- `.gitignore` hinzugefügt.
- `main` und `develop` synchronisiert.

## Deployment-Konfiguration

| Parameter | Wert |
|---|---|
| Hosting | Render |
| Service Type | Web Service |
| Runtime | Node.js 24.23.0 |
| Region | Frankfurt |
| Instance Type | Free |
| Deployment-Branch | main |
| Build Command | npm ci |
| Start Command | npm start |
| Server-Port | Dynamisch (PORT) |
| Protokoll | HTTPS |
| Deployment-Commit | a451a77 |
| Anwendungsversion | 1.1.0 |

**Anwendungs-URL:**  
https://wastecollectioncalendar.onrender.com

## Testergebnisse

| Test | Ergebnis |
|---|---|
| Lokaler Regressionstest | 9/9 bestanden |
| Cloud-Regressionstest | 11/11 bestanden |
| HTTPS-Zugriff | Bestanden |
| Smartphone-Test über WLAN | Bestanden |
| Smartphone-Test über mobiles Internet | Bestanden |
| Node.js-24-Kompatibilität | Bestanden |
| npm audit zum Release-Zeitpunkt | 0 gemeldete Sicherheitslücken |

Testdatum der finalen Cloud-Abnahme: 06.12.2026

## Sicherheitsvorfall während der Testphase

Beim Aufruf der Anwendung auf einem iPhone wurde eine unerwartete Weiterleitung auf eine fremde Webseite beobachtet.

Durchgeführte Untersuchungen:

- Manuelle Prüfung von `index.html`, `script.js` und `server.js`.
- Überprüfung des Render-Deployment-Commits.
- Überprüfung der Safari-Erweiterungen.
- Überprüfung und Bereinigung der Browserdaten.

Ergebnis:

- Keine offensichtliche Weiterleitungsursache im überprüften Anwendungscode gefunden.
- Fehler nach der Browserbereinigung nicht mehr reproduzierbar.
- Genaue Fehlerursache unbekannt.
- Keine vollständige Sicherheitsprüfung durchgeführt.

## Bekannte Einschränkungen

- Render Free wechselt bei Inaktivität in den Ruhezustand.
- Der erste Aufruf kann dadurch länger dauern.
- Zuverlässige Hintergrundbenachrichtigungen sind noch nicht implementiert.
- Protokollierung von Adressdaten muss überprüft werden.
- Abhängigkeit von der externen SAB-Datenquelle.
- Automatisierte Regressionstests sind noch nicht implementiert.

## Release

- Version: v1.1.0
- Entwicklungsbranch: US-009-cloud-v1.0.0
- Release-Branch: release/v1.1.0
- Pull Request: #13
- Release-Commit: a451a77
- Git-Tag: v1.1.0
- Release-Datum: 06.12.2026
- Integration in main: erfolgreich
- Synchronisierung von develop: erfolgreich
- Cloud-Deployment: erfolgreich
- Funktionale Abnahme: erfolgreich
- Release-Status: Veröffentlicht

**GitHub Release:**  
https://github.com/iwach-ops/WasteCollectionCalendar/releases/tag/v1.1.0

## Akzeptanzkriterien

- [x] Anwendung über das Internet erreichbar.
- [x] Anwendung über HTTPS erreichbar.
- [x] Abfuhrtermine werden korrekt angezeigt.
- [x] Mobiler Zugriff außerhalb des Heimnetzwerks möglich.
- [x] Cloud-Regressionstest erfolgreich abgeschlossen.
- [x] Release veröffentlicht.
