#!/bin/bash

# Database migration script

# Check if database is running
pg_isready -h localhost -p 5432 -U app_user
if [ $? -ne 0 ]; then
  echo "PostgreSQL is not running"
  exit 1
fi

# Run migrations
npx sequelize-cli db:migrate

# Confirm migration completion
echo "Database migrations applied successfully!"