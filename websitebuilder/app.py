import os
from flask import Flask, render_template, request, jsonify, send_from_directory
from pathlib import Path
import json

app = Flask(__name__)

# Configuration
WEBSITES_DIR = os.environ.get('WEBSITES_DIR', '/app/websites')
Path(WEBSITES_DIR).mkdir(parents=True, exist_ok=True)


@app.route('/')
def index():
    """Main page with website builder interface"""
    return render_template('index.html')


@app.route('/api/websites', methods=['GET'])
def list_websites():
    """List all created websites"""
    websites = []
    websites_path = Path(WEBSITES_DIR)

    for website_dir in websites_path.iterdir():
        if website_dir.is_dir():
            config_file = website_dir / 'config.json'
            if config_file.exists():
                with open(config_file, 'r') as f:
                    config = json.load(f)
                    websites.append({
                        'name': website_dir.name,
                        'config': config
                    })

    return jsonify(websites)


@app.route('/api/websites', methods=['POST'])
def create_website():
    """Create a new website"""
    data = request.json
    website_name = data.get('name', '').strip()

    if not website_name:
        return jsonify({'error': 'Website name is required'}), 400

    # Sanitize website name
    website_name = "".join(c for c in website_name if c.isalnum() or c in ('-', '_')).lower()

    website_path = Path(WEBSITES_DIR) / website_name

    if website_path.exists():
        return jsonify({'error': 'Website already exists'}), 400

    # Create website directory
    website_path.mkdir(parents=True)

    # Create config file
    config = {
        'name': website_name,
        'title': data.get('title', website_name),
        'description': data.get('description', ''),
        'theme': data.get('theme', 'default')
    }

    with open(website_path / 'config.json', 'w') as f:
        json.dump(config, f, indent=2)

    # Create default index.html
    html_content = f"""<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{config['title']}</title>
    <style>
        body {{
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }}
        h1 {{
            color: #333;
        }}
        .container {{
            background: #f4f4f4;
            padding: 20px;
            border-radius: 5px;
        }}
    </style>
</head>
<body>
    <div class="container">
        <h1>{config['title']}</h1>
        <p>{config['description'] or 'Willkommen auf deiner neuen Website!'}</p>
    </div>
</body>
</html>"""

    with open(website_path / 'index.html', 'w') as f:
        f.write(html_content)

    return jsonify({'success': True, 'website': config}), 201


@app.route('/api/websites/<website_name>', methods=['GET'])
def get_website(website_name):
    """Get website details"""
    website_path = Path(WEBSITES_DIR) / website_name

    if not website_path.exists():
        return jsonify({'error': 'Website not found'}), 404

    config_file = website_path / 'config.json'
    if not config_file.exists():
        return jsonify({'error': 'Website config not found'}), 404

    with open(config_file, 'r') as f:
        config = json.load(f)

    # Read HTML content
    html_file = website_path / 'index.html'
    html_content = ''
    if html_file.exists():
        with open(html_file, 'r') as f:
            html_content = f.read()

    return jsonify({
        'config': config,
        'html': html_content
    })


@app.route('/api/websites/<website_name>', methods=['PUT'])
def update_website(website_name):
    """Update website content"""
    website_path = Path(WEBSITES_DIR) / website_name

    if not website_path.exists():
        return jsonify({'error': 'Website not found'}), 404

    data = request.json

    # Update config if provided
    if 'config' in data:
        with open(website_path / 'config.json', 'w') as f:
            json.dump(data['config'], f, indent=2)

    # Update HTML if provided
    if 'html' in data:
        with open(website_path / 'index.html', 'w') as f:
            f.write(data['html'])

    return jsonify({'success': True})


@app.route('/api/websites/<website_name>', methods=['DELETE'])
def delete_website(website_name):
    """Delete a website"""
    website_path = Path(WEBSITES_DIR) / website_name

    if not website_path.exists():
        return jsonify({'error': 'Website not found'}), 404

    import shutil
    shutil.rmtree(website_path)

    return jsonify({'success': True})


@app.route('/websites/<website_name>/edit')
def edit_website(website_name):
    """Visual editor page for website"""
    website_path = Path(WEBSITES_DIR) / website_name

    if not website_path.exists():
        return 'Website not found', 404

    return render_template('editor.html', website_name=website_name)


@app.route('/preview/<website_name>')
def preview_website(website_name):
    """Preview a website"""
    website_path = Path(WEBSITES_DIR) / website_name

    if not website_path.exists():
        return 'Website not found', 404

    html_file = website_path / 'index.html'
    if not html_file.exists():
        return 'Index file not found', 404

    return send_from_directory(website_path, 'index.html')


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 40999))
    app.run(host='0.0.0.0', port=port, debug=os.environ.get('DEBUG', 'False').lower() == 'true')
