#!/bin/bash

# Database seeding script

# Seed the database with initial data
npx sequelize-cli db:seed:all

# Confirm seeding completion
echo "Database seeding completed!"