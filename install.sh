#!/bin/bash

echo "========================================"
echo "Adobe Testing Report Portal"
echo "Installing Dependencies..."
echo "========================================"
echo ""

echo "[1/3] Installing root dependencies..."
npm install
echo ""

echo "[2/3] Installing backend dependencies..."
cd backend
npm install
cd ..
echo ""

echo "[3/3] Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo ""

echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo ""
echo "To start the application, run:"
echo "  ./start.sh"
echo ""
echo "Or manually:"
echo "  npm run dev"
echo ""

