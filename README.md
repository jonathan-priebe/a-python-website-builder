# Website Builder

Ein Python-basiertes Webinterface zum Erstellen und Verwalten von Websites, das in einem Docker-Container läuft.

## Features

- Webbasiertes Interface zum Erstellen von Websites
- Einfacher WYSIWYG-Editor für HTML
- Website-Vorschau direkt im Browser
- Verwaltung mehrerer Websites
- Persistente Speicherung der erstellten Websites
- Vollständig containerisiert mit Docker

## Voraussetzungen

- Docker
- Docker Compose

## Installation

1. In das Projektverzeichnis wechseln:

```bash
cd projektbuilder
```

2. Optionale Konfiguration erstellen:

```bash
cp .env.example .env
```

Dann die `.env`-Datei nach Bedarf anpassen.

## Verwendung

### Mit Docker Compose starten

```bash
docker-compose up -d
```

Der Website Builder ist nun unter `http://localhost:40999` erreichbar.

### Logs anzeigen

```bash
docker-compose logs -f websitebuilder
```

### Container stoppen

```bash
docker-compose down
```

### Container stoppen und Volumes löschen

```bash
docker-compose down -v
```

## Projektstruktur

```
projektbuilder/
├── docker/
│   ├── Dockerfile          # Docker-Image-Definition
│   └── entrypoint.sh       # Container-Startskript
├── websitebuilder/
│   ├── app.py              # Flask-Hauptanwendung
│   ├── requirements.txt    # Python-Abhängigkeiten
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css   # Styling
│   │   └── js/
│   │       └── app.js      # Frontend-Logik
│   └── templates/
│       └── index.html      # Haupt-HTML-Template
├── websites/               # Erstellte Websites (wird automatisch erstellt)
├── .env.example            # Beispiel-Umgebungsvariablen
├── .gitignore              # Git-Ignore-Datei
├── docker-compose.yml      # Docker-Compose-Konfiguration
└── README.md               # Diese Datei
```

## Konfiguration

Die folgenden Umgebungsvariablen können in der `.env`-Datei konfiguriert werden:

| Variable | Beschreibung | Standard |
|----------|--------------|----------|
| `PORT` | Port für das Webinterface | `40999` |
| `DEBUG` | Debug-Modus aktivieren | `False` |
| `WEBSITES_DIR` | Verzeichnis für erstellte Websites | `/app/websites` |

## API-Endpunkte

Der Website Builder bietet folgende REST-API-Endpunkte:

### Websites verwalten

- `GET /api/websites` - Alle Websites auflisten
- `POST /api/websites` - Neue Website erstellen
- `GET /api/websites/<name>` - Website-Details abrufen
- `PUT /api/websites/<name>` - Website aktualisieren
- `DELETE /api/websites/<name>` - Website löschen

### Vorschau

- `GET /preview/<name>` - Website-Vorschau anzeigen

## Bedienung des Website Builders

1. **Neue Website erstellen:**
   - Name, Titel und Beschreibung eingeben
   - Auf "Website erstellen" klicken

2. **Website bearbeiten:**
   - Auf "Bearbeiten" bei der gewünschten Website klicken
   - HTML-Code im Editor anpassen
   - Konfiguration (Titel, Beschreibung) bearbeiten
   - Auf "Speichern" klicken

3. **Website-Vorschau:**
   - Auf "Vorschau" klicken, um die Website in einem neuen Tab anzusehen

4. **Website löschen:**
   - Auf "Löschen" klicken und Aktion bestätigen

## Entwicklung

### Lokales Testen ohne Docker

```bash
cd websitebuilder
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
export PORT=40999
python app.py
```

### Docker-Image neu erstellen

```bash
docker-compose build --no-cache
docker-compose up -d
```

## Troubleshooting

### Port bereits in Verwendung

Falls Port 40999 bereits belegt ist, in der `.env`-Datei einen anderen Port konfigurieren:

```
PORT=41000
```

### Container startet nicht

Logs überprüfen:

```bash
docker-compose logs websitebuilder
```

### Websites werden nicht gespeichert

Sicherstellen, dass das `websites`-Verzeichnis die richtigen Berechtigungen hat und das Volume korrekt gemountet ist.

## Sicherheitshinweise

⚠ Dieses Tool ist für lokale Entwicklung und Testzwecke gedacht. Für den Produktionseinsatz sollten folgende Maßnahmen ergriffen werden:

- Authentifizierung implementieren
- Input-Validierung verstärken
- HTTPS verwenden
- Sicherheits-Header setzen
- Rate-Limiting aktivieren

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz.

## Support

Bei Fragen oder Problemen bitte ein Issue erstellen.
