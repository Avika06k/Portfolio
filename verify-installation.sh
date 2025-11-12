#!/bin/bash

# Movie Watchlist - Installation Verification Script
# This script checks if all files are in place and dependencies are installed

echo "🎬 Movie Watchlist - Installation Verification"
echo "=============================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check counters
PASSED=0
FAILED=0

# Function to check file exists
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} $1 (missing)"
        ((FAILED++))
    fi
}

# Function to check directory exists
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅${NC} $1/"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} $1/ (missing)"
        ((FAILED++))
    fi
}

echo "📁 Checking Project Structure..."
echo "--------------------------------"

# Check directories
check_dir "backend"
check_dir "backend/models"
check_dir "backend/routes"
check_dir "frontend"

echo ""
echo "📄 Checking Backend Files..."
echo "----------------------------"

# Check backend files
check_file "backend/package.json"
check_file "backend/server.js"
check_file "backend/models/Movie.js"
check_file "backend/routes/movies.js"
check_file "backend/.env"

echo ""
echo "📄 Checking Frontend Files..."
echo "-----------------------------"

# Check frontend files
check_file "frontend/index.html"
check_file "frontend/styles.css"
check_file "frontend/script.js"

echo ""
echo "📚 Checking Documentation..."
echo "---------------------------"

# Check documentation
check_file "README.md"
check_file "QUICKSTART.md"
check_file "TESTING.md"

echo ""
echo "📦 Checking Dependencies..."
echo "--------------------------"

# Check if node_modules exists
if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✅${NC} backend/node_modules/ (dependencies installed)"
    ((PASSED++))
    
    # Check specific packages
    if [ -d "backend/node_modules/express" ]; then
        echo -e "${GREEN}✅${NC} Express.js installed"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} Express.js not found"
        ((FAILED++))
    fi
    
    if [ -d "backend/node_modules/mongoose" ]; then
        echo -e "${GREEN}✅${NC} Mongoose installed"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} Mongoose not found"
        ((FAILED++))
    fi
    
    if [ -d "backend/node_modules/cors" ]; then
        echo -e "${GREEN}✅${NC} CORS installed"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} CORS not found"
        ((FAILED++))
    fi
else
    echo -e "${RED}❌${NC} backend/node_modules/ (dependencies not installed)"
    echo -e "${YELLOW}⚠️${NC}  Run: cd backend && npm install"
    ((FAILED++))
fi

echo ""
echo "🔍 Checking Node.js..."
echo "---------------------"

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅${NC} Node.js installed: $NODE_VERSION"
    ((PASSED++))
else
    echo -e "${RED}❌${NC} Node.js not found"
    ((FAILED++))
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✅${NC} npm installed: $NPM_VERSION"
    ((PASSED++))
else
    echo -e "${RED}❌${NC} npm not found"
    ((FAILED++))
fi

echo ""
echo "🧪 Validating JavaScript Syntax..."
echo "----------------------------------"

# Validate JavaScript files
cd backend
if node -c server.js 2>/dev/null; then
    echo -e "${GREEN}✅${NC} server.js syntax valid"
    ((PASSED++))
else
    echo -e "${RED}❌${NC} server.js has syntax errors"
    ((FAILED++))
fi

if node -c models/Movie.js 2>/dev/null; then
    echo -e "${GREEN}✅${NC} models/Movie.js syntax valid"
    ((PASSED++))
else
    echo -e "${RED}❌${NC} models/Movie.js has syntax errors"
    ((FAILED++))
fi

if node -c routes/movies.js 2>/dev/null; then
    echo -e "${GREEN}✅${NC} routes/movies.js syntax valid"
    ((PASSED++))
else
    echo -e "${RED}❌${NC} routes/movies.js has syntax errors"
    ((FAILED++))
fi

cd ..

echo ""
echo "⚙️  Checking Configuration..."
echo "----------------------------"

# Check .env file
if [ -f "backend/.env" ]; then
    if grep -q "MONGODB_URI" backend/.env; then
        echo -e "${GREEN}✅${NC} .env file configured"
        ((PASSED++))
        
        # Check if it's still the default
        if grep -q "mongodb://localhost:27017" backend/.env; then
            echo -e "${YELLOW}⚠️${NC}  Using default MongoDB URI (localhost)"
            echo -e "${YELLOW}   ${NC} Update backend/.env with your MongoDB Atlas URI for cloud database"
        fi
    else
        echo -e "${RED}❌${NC} .env file missing MONGODB_URI"
        ((FAILED++))
    fi
else
    echo -e "${RED}❌${NC} .env file not found"
    ((FAILED++))
fi

echo ""
echo "=============================================="
echo "📊 Verification Results"
echo "=============================================="
echo -e "${GREEN}Passed: $PASSED${NC}"
echo -e "${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All checks passed! Your installation is complete.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Configure MongoDB in backend/.env (if not already done)"
    echo "2. Start the backend: cd backend && npm start"
    echo "3. Open frontend: cd frontend && python3 -m http.server 8000"
    echo "4. Visit: http://localhost:8000"
    echo ""
    echo "📖 Read QUICKSTART.md for detailed instructions"
    exit 0
else
    echo -e "${RED}⚠️  Some checks failed. Please fix the issues above.${NC}"
    echo ""
    echo "Common fixes:"
    echo "- Install dependencies: cd backend && npm install"
    echo "- Create .env file: cp backend/.env.example backend/.env"
    echo ""
    exit 1
fi
