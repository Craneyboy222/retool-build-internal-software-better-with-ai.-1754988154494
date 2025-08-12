#!/bin/bash

# Setup script for the enterprise application

# Ensure script is run as root
if [ "$(id -u)" -ne 0 ]; then
  echo "This script must be run as root" >&2
  exit 1
fi

# Update system packages
apt-get update -y
apt-get upgrade -y

# Install necessary packages
apt-get install -y nodejs npm postgresql mongodb

# Install project dependencies
npm install

# Set up environment variables
export NODE_ENV=production
export DB_HOST=localhost
export DB_PORT=5432
export DB_USER=app_user
export DB_PASS=secure_password

# Generate environment configuration
cat <<EOL > .env
NODE_ENV=production
DB_HOST=localhost
DB_PORT=5432
DB_USER=app_user
DB_PASS=secure_password
EOL

# Ensure database servers are running
systemctl start postgresql
systemctl start mongod

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Confirm successful setup
echo "Setup complete!"