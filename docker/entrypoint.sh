#!/bin/bash
set -e

echo "Starting Website Builder..."
echo "Port: ${PORT:-40999}"
echo "Debug: ${DEBUG:-False}"
echo "Websites directory: ${WEBSITES_DIR:-/app/websites}"

# Ensure websites directory exists
mkdir -p "${WEBSITES_DIR:-/app/websites}"

# Start Flask application
exec python app.py
