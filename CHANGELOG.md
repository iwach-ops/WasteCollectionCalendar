# Changelog

Alle wesentlichen Änderungen der Anwendung WasteCollectionCalendar werden in dieser Datei dokumentiert.

## [1.1.1] – Unreleased

### Fixed

- Fehlerhafte Datumsformatierung bei HEUTE- und MORGEN-Benachrichtigungen korrigiert.
- Einheitliches Datumsformat `dd.MM.yyyy` sichergestellt.
- Lokaler Regressionstest: 9/9 bestanden.
- Bugfix-Branch: `bugfix/date-format`
- Pull Request: #15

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