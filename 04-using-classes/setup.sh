#!/usr/bin/env bash

echo "Setting up and testing the TypeScript AI Agents project..."

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Build the project
echo "Building the project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🎉 TypeScript conversion completed successfully!"
    echo ""
    echo "To run the application:"
    echo "1. Add your OpenAI API key to the .env file"
    echo "2. Run: npm run dev"
    echo ""
    echo "Test customers:"
    echo "- John Doe, PIN: 1234"
    echo "- Jane Smith, PIN: 5678"
    echo ""
    echo "Available commands:"
    echo "- npm run dev     # Run in development mode"
    echo "- npm run build   # Build for production"  
    echo "- npm start       # Run built version"
    echo "- npm run clean   # Clean build directory"
else
    echo "❌ Build failed!"
    exit 1
fi