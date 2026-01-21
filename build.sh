#!/bin/bash

# Build script for production deployment

echo "Building ExpenseMate for production..."

# Build frontend
echo -e "\nBuilding frontend..."
cd client
npm run build

if [ $? -eq 0 ]; then
    echo "✓ Frontend built successfully!"
else
    echo "✗ Frontend build failed!"
    cd ..
    exit 1
fi

cd ..

echo -e "\n✓ Build complete!"
echo -e "\nNext steps:"
echo "1. Deploy frontend: firebase deploy --only hosting"
echo "2. Deploy backend to Render or your preferred platform"
echo "3. Update VITE_API_URL in client/.env with production backend URL"
echo "4. Rebuild frontend if API URL changed"
