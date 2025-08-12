#!/bin/bash

# Test script for running unit and integration tests

# Install testing dependencies
npm install --only=dev

# Run tests
npm test

# Check test results
if [ $? -ne 0 ]; then
  echo "Tests failed!"
  exit 1
fi

echo "All tests passed successfully!"