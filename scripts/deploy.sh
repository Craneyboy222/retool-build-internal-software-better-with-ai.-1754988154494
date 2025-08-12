#!/bin/bash

# Deployment script for the enterprise application

# Pull the latest code from version control
git pull origin main

# Build the project
./scripts/build.sh

# Restart the application server
pm stop && pm start

# Validate deployment
curl -f http://localhost:3000/api/health || { echo "Deployment failed"; exit 1; }

echo "Deployment succeeded!"