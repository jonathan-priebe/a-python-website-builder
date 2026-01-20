# Website Builder

A Python-based web interface for creating and managing websites, running in a Docker container.

## Features

- Web-based interface for creating websites
- Simple WYSIWYG editor for HTML
- Website preview directly in the browser
- Management of multiple websites
- Persistent storage of created websites
- Fully containerized with Docker

## Prerequisites

- Docker
- Docker Compose

## Installation

1. Navigate to the project directory:

```bash
cd projektbuilder
```

2. Create optional configuration:

```bash
cp .env.example .env
```

Then adjust the `.env` file as needed.

## Usage

### Start with Docker Compose

```bash
docker-compose up -d
```

The Website Builder is now accessible at `http://localhost:40999`.

### View logs

```bash
docker-compose logs -f websitebuilder
```

### Stop container

```bash
docker-compose down
```

### Stop container and delete volumes

```bash
docker-compose down -v
```

## Project Structure

```
projektbuilder/
├── docker/
│   ├── Dockerfile          # Docker image definition
│   └── entrypoint.sh       # Container startup script
├── websitebuilder/
│   ├── app.py              # Flask main application
│   ├── requirements.txt    # Python dependencies
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css   # Styling
│   │   └── js/
│   │       └── app.js      # Frontend logic
│   └── templates/
│       └── index.html      # Main HTML template
├── websites/               # Created websites (created automatically)
├── .env.example            # Example environment variables
├── .gitignore              # Git ignore file
├── docker-compose.yml      # Docker Compose configuration
└── README.md               # This file
```

## Configuration

The following environment variables can be configured in the `.env` file:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Port for the web interface | `40999` |
| `DEBUG` | Enable debug mode | `False` |
| `WEBSITES_DIR` | Directory for created websites | `/app/websites` |

## API Endpoints

The Website Builder offers the following REST API endpoints:

### Managing Websites

- `GET /api/websites` - List all websites
- `POST /api/websites` - Create new website
- `GET /api/websites/<name>` - Retrieve website details
- `PUT /api/websites/<name>` - Update website
- `DELETE /api/websites/<name>` - Delete website

### Preview

- `GET /preview/<name>` - Display website preview

## Using the Website Builder

1. **Create new website:**
   - Enter name, title, and description
   - Click "Create Website"

2. **Edit website:**
   - Click "Edit" for the desired website
   - Adjust HTML code in the editor
   - Edit configuration (title, description)
   - Click "Save"

3. **Website preview:**
   - Click "Preview" to view the website in a new tab

4. **Delete website:**
   - Click "Delete" and confirm action

## Development

### Local testing without Docker

```bash
cd websitebuilder
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
export PORT=40999
python app.py
```

### Rebuild Docker image

```bash
docker-compose build --no-cache
docker-compose up -d
```

## Troubleshooting

### Port already in use

If port 40999 is already occupied, configure a different port in the `.env` file:

```
PORT=41000
```

### Container does not start

Check logs:

```bash
docker-compose logs websitebuilder
```

### Websites are not being saved

Ensure that the `websites` directory has the correct permissions and the volume is mounted correctly.

## Security Notes

⚠ This tool is intended for local development and testing purposes. For production use, the following measures should be taken:

- Implement authentication
- Strengthen input validation
- Use HTTPS
- Set security headers
- Enable rate limiting

## License

This project is licensed under the MIT License.

## Support

For questions or problems, please create an issue.
