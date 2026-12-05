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

## Deployment-Konfiguration

| Parameter | Wert |
|---|---|
| Hosting | Render |
| Service Type | Web Service |
| Runtime | Node.js |
| Region | Frankfurt |
| Instance Type | Free |
| Build Command | npm ci |
| Start Command | npm start |

## Testergebnisse

- [x] Lokaler Regressionstest
- [x] Smartphone-Test über WLAN
- [x] Cloud-Deployment
- [x] Funktionstest über HTTPS
- [x] Smartphone-Test über mobiles Internet

## Bekannte Einschränkungen

- Render Free wechselt bei Inaktivität in den Ruhezustand.
- Der erste Aufruf kann dadurch länger dauern.
- Zuverlässige Hintergrundbenachrichtigungen sind noch nicht implementiert.
- Protokollierung von Adressdaten muss überprüft werden.
- Abhängigkeit von der externen SAB-Datenquelle.

## Release

- Zielversion: v1.1.0
- Entwicklungsbranch: US-009-cloud-v1.0.0
- Integration in develop: erfolgreich
- Funktionale Abnahme: erfolgreich
- Release-Status: In Vorbereitung