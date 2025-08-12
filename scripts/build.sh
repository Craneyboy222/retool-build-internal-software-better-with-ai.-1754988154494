#!/bin/bash

# Build script for the enterprise application

# Clean previous builds
rm -rf dist

# Build the frontend
npm run build --prefix frontend

# Build the backend
npm run build --prefix backend

# Compile UI components
npm run compile:ui

# Confirm build completion
echo "Build completed successfully!"