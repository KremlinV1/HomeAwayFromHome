#!/usr/bin/env bash
# Exit on error
set -o errexit

# Install python dependencies
pip install -r requirements.txt

# Create necessary directories
mkdir -p database

# Initialize the SQLite database (for development)
python -c "from main import app, db; app.app_context().push(); db.create_all()"

# Seed initial data if needed (optional)
# python -c "from main import app; from src.routes.properties import seed_properties; app.app_context().push(); seed_properties()"

echo "Build completed successfully!"
