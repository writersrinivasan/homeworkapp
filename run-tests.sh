#!/bin/bash

# Exit on error
set -e

# Root directory
ROOT_DIR=$(pwd)

echo "=== Running Backend Tests ==="
cd $ROOT_DIR/backend
npm test

echo "=== Running Frontend Tests ==="
cd $ROOT_DIR/frontend
npm test

echo "=== Running E2E Tests ==="
echo "Make sure both frontend and backend servers are running!"
echo "Frontend should be on http://localhost:3001"
echo "Backend should be on http://localhost:5001"
read -p "Press enter to continue with E2E tests (or Ctrl+C to cancel)"

cd $ROOT_DIR
node e2e-tests.js

echo "=== All Tests Completed Successfully ==="
