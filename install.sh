#!/bin/bash

echo "Installing Weather App dependencies..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not available. Please check your Node.js installation."
    exit 1
fi

echo "Node.js version:"
node --version
echo

# Install dependencies
echo "Installing npm packages..."
npm install

if [ $? -ne 0 ]; then
    echo "Error: Failed to install dependencies."
    exit 1
fi

echo
echo "Installation completed successfully!"
echo
echo "To start the app, run: npm start"
echo
