#!/bin/bash

echo "Fixing Backend Installation for Python 3.13..."
echo "=============================================="

cd backend

# Remove old virtual environment
if [ -d "venv" ]; then
    echo "Removing old virtual environment..."
    rm -rf venv
fi

# Create fresh virtual environment
echo "Creating fresh virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check Python version
echo ""
echo "Python version:"
python --version
echo ""

# Upgrade pip and build tools
echo "Upgrading pip and setuptools..."
pip install --upgrade pip setuptools wheel

# Install dependencies
echo ""
echo "Installing dependencies (this may take a minute)..."
pip install --upgrade -r requirements.txt

if [ $? -eq 0 ]; then
    echo ""
    echo "=============================================="
    echo "✅ Backend fix complete!"
    echo "=============================================="
    echo ""
    echo "You can now start the backend with:"
    echo "  ./start-backend.sh"
    echo ""
    echo "Or manually:"
    echo "  cd backend && source venv/bin/activate && python main.py"
    echo ""
else
    echo ""
    echo "❌ Installation failed. Please check the errors above."
    echo ""
fi

