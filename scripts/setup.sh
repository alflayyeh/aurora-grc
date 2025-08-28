#!/bin/bash

# AuroraGRC Setup Script
# This script sets up the development environment for AuroraGRC

set -e

echo "🌌 Setting up AuroraGRC development environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node --version)"
        exit 1
    fi
    
    print_success "Node.js $(node --version) ✓"
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm 9+ first."
        exit 1
    fi
    
    NPM_VERSION=$(npm --version | cut -d'.' -f1)
    if [ "$NPM_VERSION" -lt 9 ]; then
        print_error "npm version 9+ is required. Current version: $(npm --version)"
        exit 1
    fi
    
    print_success "npm $(npm --version) ✓"
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! docker info &> /dev/null; then
        print_error "Docker is not running. Please start Docker first."
        exit 1
    fi
    
    print_success "Docker $(docker --version) ✓"
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "Docker Compose $(docker-compose --version) ✓"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Install root dependencies
    npm install
    
    # Install package dependencies
    cd packages/database && npm install && cd ../..
    cd packages/schemas && npm install && cd ../..
    cd packages/ui && npm install && cd ../..
    
    # Install app dependencies
    cd apps/web && npm install && cd ../..
    
    print_success "Dependencies installed ✓"
}

# Setup environment
setup_environment() {
    print_status "Setting up environment..."
    
    # Copy environment file if it doesn't exist
    if [ ! -f .env.local ]; then
        if [ -f env.example ]; then
            cp env.example .env.local
            print_success "Environment file created from template ✓"
        else
            print_warning "No env.example found. Please create .env.local manually."
        fi
    else
        print_success "Environment file already exists ✓"
    fi
    
    # Create necessary directories
    mkdir -p logs
    mkdir -p .data
    mkdir -p .cache
    
    print_success "Environment setup complete ✓"
}

# Start infrastructure
start_infrastructure() {
    print_status "Starting infrastructure services..."
    
    # Start Docker services
    docker-compose up -d postgres redis minio
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 10
    
    # Check service health
    if docker-compose ps | grep -q "healthy"; then
        print_success "Infrastructure services started ✓"
    else
        print_warning "Some services may not be fully ready yet. Continuing..."
    fi
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Generate Prisma client
    cd packages/database
    npm run generate
    
    # Run migrations
    npm run migrate
    
    # Seed database
    npm run seed
    
    cd ../..
    
    print_success "Database setup complete ✓"
}

# Build packages
build_packages() {
    print_status "Building packages..."
    
    # Build shared packages
    cd packages/schemas && npm run build && cd ../..
    cd packages/ui && npm run build && cd ../..
    
    print_success "Packages built ✓"
}

# Start development servers
start_dev_servers() {
    print_status "Starting development servers..."
    
    # Start in background
    npm run dev &
    
    print_success "Development servers started ✓"
    print_status "Web app: http://localhost:3000"
    print_status "API: http://localhost:3001"
    print_status "MinIO Console: http://localhost:9001"
}

# Main setup function
main() {
    echo "🚀 AuroraGRC Setup"
    echo "=================="
    
    check_prerequisites
    install_dependencies
    setup_environment
    start_infrastructure
    setup_database
    build_packages
    start_dev_servers
    
    echo ""
    echo "🎉 Setup complete! AuroraGRC is ready for development."
    echo ""
    echo "📱 Access your application:"
    echo "   • Web App: http://localhost:3000"
    echo "   • API: http://localhost:3001"
    echo "   • MinIO Console: http://localhost:9001"
    echo ""
    echo "🔧 Useful commands:"
    echo "   • npm run dev          - Start all services"
    echo "   • npm run docker:up    - Start infrastructure"
    echo "   • npm run docker:down  - Stop infrastructure"
    echo "   • npm run db:studio    - Open database studio"
    echo ""
    echo "📚 Documentation: README.md"
    echo "🐛 Issues: Check the logs/ directory for any errors"
}

# Run setup
main "$@"
