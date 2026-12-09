# Changelog

Alle wesentlichen Änderungen der Anwendung WasteCollectionCalendar werden in dieser Datei dokumentiert.

## [1.1.1] – 2026-12-09

### Fixed

- Fehlerhafte Datumsformatierung bei HEUTE- und MORGEN-Benachrichtigungen korrigiert.
- Einheitliches Datumsformat `dd.MM.yyyy` sichergestellt.

### Documentation

- Zentrales CHANGELOG.md für die Versionshistorie eingeführt.

### Quality Assurance

- Lokaler Regressionstest: 9/9 bestanden.
- Cloud-Regressionstest: 11/11 bestanden.
- HEUTE- und MORGEN-Benachrichtigungen erfolgreich verifiziert.
- Mobiler Zugriff über WLAN und mobiles Internet erfolgreich getestet.

### Release

- Release-Typ: Patch Release
- Bugfix-Branch: `bugfix/date-format`
- Release-Branch: `release/v1.1.1`
- Bugfix Pull Request: #15
- Release Pull Request: #16
- Deployment-Commit: `698f37b`
- Git-Tag: `v1.1.1`
- Automatisches Render-Deployment: erfolgreich
- Release-Status: Veröffentlicht

**GitHub Release:**

https://github.com/iwach-ops/WasteCollectionCalendar/releases/tag/v1.1.1

## [1.1.0] – 2026-12-06

### Added

- Cloud-Deployment über Render.
- Öffentlicher Zugriff über HTTPS.
- Mobiler Zugriff außerhalb des Heimnetzwerks.

### Changed

- Frontend-Bereitstellung über Express.
- Relative API-Adressen.
- Dynamische Port-Konfiguration.
- Node.js 24 als Runtime-Anforderung.

### Security

- Abhängigkeiten aktualisiert.
- npm audit zum Release-Zeitpunkt: 0 gemeldete Sicherheitslücken.

## [1.0.0]

- Erste Anwendungsversion.
