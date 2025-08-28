# 🚀 Getting Started with AuroraGRC

## Current Status

AuroraGRC is a comprehensive GRC platform that has been scaffolded with the following components:

### ✅ Completed Components

1. **Monorepo Structure**
   - Turbo configuration for build pipeline
   - Workspace setup with npm workspaces
   - Package organization (apps, packages, infra)

2. **Database Layer**
   - Complete Prisma schema with 20+ models
   - Comprehensive data model covering all GRC domains
   - PostgreSQL initialization scripts with custom functions
   - Seed data for 3 sample tenants with realistic data

3. **Shared Packages**
   - **Schemas**: Zod validation schemas for all entities
   - **UI**: Design system with shadcn/ui components
   - **Config**: TypeScript and build configurations

4. **Web Application**
   - Next.js 14 with App Router
   - TailwindCSS with custom AuroraGRC design system
   - Dark mode by default with theme toggle
   - Responsive dashboard with key components

5. **Dashboard Components**
   - Executive header with welcome message
   - KPI cards showing key metrics
   - Interactive risk heatmap (5x5 matrix)
   - Recent incidents display
   - Overdue tasks overview
   - Compliance framework status

6. **Infrastructure**
   - Docker Compose for local development
   - PostgreSQL, Redis, MinIO services
   - Health checks and service dependencies

### 🔧 Setup Instructions

#### Prerequisites
- Node.js 18+ and npm 9+
- Docker and Docker Compose
- Git

#### Quick Start

1. **Clone and Setup**
   ```bash
   git clone <your-repo-url>
   cd Aurora-Grc
   chmod +x scripts/setup.sh
   ./scripts/setup.sh
   ```

2. **Manual Setup (Alternative)**
   ```bash
   # Install dependencies
   npm install
   
   # Start infrastructure
   npm run docker:up
   
   # Setup database
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   
   # Start development
   npm run dev
   ```

3. **Access Points**
   - **Web App**: http://localhost:3000
   - **API**: http://localhost:3001 (when implemented)
   - **MinIO Console**: http://localhost:9001
   - **Database**: localhost:5432

### 🎯 Next Steps

#### Immediate Priorities

1. **Complete UI Package**
   - Fix TypeScript configuration
   - Add remaining shadcn/ui components
   - Create component stories for Storybook

2. **Implement API Layer**
   - NestJS application with GraphQL
   - Risk management endpoints
   - Authentication and authorization
   - File upload handling

3. **Enhance Frontend**
   - Complete risk management module
   - Incident management workflows
   - Compliance mapping interface
   - Report generation

#### Development Workflow

1. **Adding New Features**
   - Create schemas in `packages/schemas/src/`
   - Update database in `packages/database/prisma/`
   - Build UI components in `packages/ui/src/`
   - Implement API in `apps/api/src/`
   - Add frontend pages in `apps/web/app/`

2. **Testing Strategy**
   - Unit tests for schemas and utilities
   - Integration tests for API endpoints
   - E2E tests with Playwright
   - Visual regression with Chromatic

### 🏗️ Architecture Overview

```
Aurora-Grc/
├── apps/
│   ├── web/           # Next.js frontend ✅
│   ├── api/           # NestJS API (🔄 in progress)
│   ├── jobs/          # BullMQ worker (🔄 planned)
│   └── storybook/     # Component library (🔄 planned)
├── packages/
│   ├── ui/            # Shared design system ✅
│   ├── schemas/       # Zod schemas & types ✅
│   ├── sdk/           # Typed API client (🔄 planned)
│   └── database/      # Prisma schema & migrations ✅
├── infra/
│   ├── docker/        # Local development ✅
│   └── terraform/     # AWS infrastructure (🔄 planned)
└── scripts/           # Build & deployment ✅
```

### 🎨 Design System

- **Color Palette**: Deep charcoal backgrounds with electric accent gradients
- **Typography**: Inter font family for modern readability
- **Components**: Rounded corners (rounded-2xl), soft shadows, generous whitespace
- **Animations**: Framer Motion micro-interactions (120-180ms transitions)
- **Dark Mode**: Default with theme toggle

### 📊 Demo Data

The platform comes pre-seeded with:
- **3 Sample Tenants**: FinServCo, HealthCo, RetailCo
- **25+ Risks** across categories with linked controls
- **10+ KRIs** with threshold monitoring
- **8+ Incidents** with full lifecycle
- **6+ Audits** with findings and action plans
- **30+ Obligations** mapped to controls
- **10+ Vendors** with questionnaires

### 🔒 Security Features

- Multi-tenant architecture with row-level security
- RBAC with fine-grained permissions
- Audit logging for all data changes
- JWT authentication with refresh tokens
- OAuth/OIDC integration ready

### 🚀 Performance Targets

- Page Load: < 2 seconds for dashboard
- API Response: P95 < 300ms for standard operations
- Database Queries: Optimized with proper indexing
- File Uploads: S3-compatible storage with CDN

### 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests and documentation
5. Submit a pull request

### 📚 Documentation

- **README.md**: Comprehensive project overview
- **GETTING_STARTED.md**: This guide
- **env.example**: Environment configuration template
- **docker-compose.yml**: Local development setup

### 🐛 Troubleshooting

#### Common Issues

1. **Database Connection**
   - Ensure PostgreSQL is running: `docker-compose ps`
   - Check environment variables in `.env.local`

2. **Build Errors**
   - Clear node_modules: `npm run clean`
   - Reinstall dependencies: `npm install`

3. **Port Conflicts**
   - Check if ports 3000, 3001, 5432, 6379, 9000 are available
   - Modify docker-compose.yml if needed

#### Getting Help

- Check the logs: `npm run docker:logs`
- Review component errors in browser console
- Verify all services are healthy: `docker-compose ps`

---

**AuroraGRC is ready for development!** 🎉

Start with the setup script and explore the dashboard. The foundation is solid and ready for building out the remaining modules.
