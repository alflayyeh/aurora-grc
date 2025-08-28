# 🌌 AuroraGRC

**Production-grade, venture-ready GRC platform with modern startup aesthetic**

AuroraGRC is a comprehensive Governance, Risk, and Compliance (GRC) platform designed to deliver feature-equivalent alternatives to leading GRC suites while maintaining a modern, elegant startup aesthetic. Built with enterprise-grade architecture and beautiful UX.

## ✨ Features

### 🎯 Core Modules

- **Enterprise Risk Management (ERM)**
  - Risk register with taxonomy and ownership
  - Inherent vs Residual risk assessments
  - Treatment plans and KRIs
  - Interactive heatmaps and bow-tie analysis

- **Compliance Management**
  - Framework library (ISO 31000, COSO, SOX, GDPR)
  - Obligations register and control mapping
  - Automated reminders and attestations

- **Policy & Document Management**
  - Versioned policies with audit trails
  - Rich text editor and clause templates
  - Distribution and acknowledgment tracking

- **Audit Management**
  - Annual audit planning and risk-based scoping
  - Workpapers and findings management
  - Issue lifecycle and remediation tracking

- **Incident & Issue Management**
  - Intake forms and classification
  - RCA (5-whys, fishbone) and CAPA
  - SLA management and workflow automation

- **Third-Party Risk (TPRM)**
  - Vendor inventory and tiering
  - Due diligence questionnaires
  - Risk scoring and remediation plans

- **ESG Management**
  - Metric register and data collection
  - Trend analysis and KPI dashboards
  - Sustainability reporting

### 🚀 Technical Features

- **Multi-tenant Architecture** with SOC2 compliance
- **Real-time Dashboards** with executive overview
- **Workflow Engine** for process automation
- **Rule Engine** for conditional actions
- **Evidence Vault** with integrity verification
- **Advanced Analytics** and reporting
- **Mobile-responsive** design
- **Dark mode** by default with theme toggle

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Radix primitives, Framer Motion
- **Backend**: NestJS, GraphQL + REST, BullMQ for jobs
- **Database**: PostgreSQL with Prisma ORM
- **Storage**: S3-compatible (MinIO/R2)
- **Authentication**: Auth.js with OAuth/OIDC
- **Infrastructure**: Docker, Terraform, AWS

### Monorepo Structure

```
Aurora-Grc/
├── apps/
│   ├── web/           # Next.js frontend
│   ├── api/           # NestJS API
│   ├── jobs/          # BullMQ worker
│   └── storybook/     # Component library
├── packages/
│   ├── ui/            # Shared design system
│   ├── schemas/       # Zod schemas & types
│   ├── sdk/           # Typed API client
│   └── database/      # Prisma schema & migrations
├── infra/
│   ├── docker/        # Local development
│   └── terraform/     # AWS infrastructure
└── scripts/           # Build & deployment
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- Docker and Docker Compose
- PostgreSQL 15+ (for local development)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/aurora-grc.git
   cd aurora-grc
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start infrastructure services**
   ```bash
   npm run docker:up
   ```

4. **Set up database**
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

### Access Points

- **Web App**: http://localhost:3000
- **API**: http://localhost:3001
- **MinIO Console**: http://localhost:9001
- **Storybook**: http://localhost:6006

## 📊 Demo Data

The platform comes pre-seeded with comprehensive demo data:

- **3 Sample Tenants**: FinServCo, HealthCo, RetailCo
- **25+ Risks** across categories with linked controls
- **10+ KRIs** with threshold monitoring
- **8+ Incidents** with full lifecycle
- **6+ Audits** with findings and action plans
- **30+ Obligations** mapped to controls
- **10+ Vendors** with questionnaires

### Sample Login Credentials

```
FinServCo Tenant:
- CEO: john.ceo@finservco.com
- CRO: sarah.cro@finservco.com
- Risk Manager: mike.risk@finservco.com
```

## 🎨 Design System

### Visual Identity

- **Color Palette**: Deep charcoal backgrounds with electric accent gradients
- **Typography**: Inter font family for modern readability
- **Components**: Rounded corners (rounded-2xl), soft shadows, generous whitespace
- **Animations**: Framer Motion micro-interactions (120-180ms transitions)

### Key Screens

- **Executive Dashboard**: KPI cards, risk trends, overdue actions
- **Risk Heatmap**: Interactive 5x5 matrix with drill-down
- **Compliance Mapping**: Visual obligation-control relationships
- **Incident Management**: Intake forms and RCA workflows
- **Audit Findings**: Kanban-style issue tracking

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev              # Start all services
npm run build           # Build all packages
npm run test            # Run tests
npm run lint            # Lint code

# Database
npm run db:generate     # Generate Prisma client
npm run db:migrate      # Run migrations
npm run db:seed         # Seed demo data
npm run db:studio       # Open Prisma Studio

# Docker
npm run docker:up       # Start services
npm run docker:down     # Stop services
npm run docker:logs     # View logs
```

### Adding New Features

1. **Create schemas** in `packages/schemas/src/`
2. **Update database** in `packages/database/prisma/`
3. **Build UI components** in `packages/ui/src/`
4. **Implement API** in `apps/api/src/`
5. **Add frontend pages** in `apps/web/app/`

## 🧪 Testing

### Test Strategy

- **Unit Tests**: Schemas, services, utilities
- **Integration Tests**: API endpoints, database operations
- **E2E Tests**: Playwright for critical user flows
- **Visual Regression**: Chromatic for component testing

### Running Tests

```bash
npm run test            # Run all tests
npm run test:unit       # Unit tests only
npm run test:e2e        # End-to-end tests
npm run test:coverage   # Coverage report
```

## 🚀 Deployment

### Production Build

```bash
npm run build           # Build all packages
npm run docker:build    # Build production images
npm run deploy          # Deploy to production
```

### Infrastructure

- **AWS ECS Fargate** for containerized services
- **RDS PostgreSQL** for production database
- **ElastiCache Redis** for caching and queues
- **S3 + CloudFront** for file storage and CDN
- **Terraform** for infrastructure as code

## 📈 Performance

### Benchmarks

- **Page Load**: < 2 seconds for dashboard
- **API Response**: P95 < 300ms for standard operations
- **Database Queries**: Optimized with proper indexing
- **File Uploads**: S3-compatible storage with CDN

### Monitoring

- **OpenTelemetry** for distributed tracing
- **Application metrics** with Prometheus
- **Structured logging** with correlation IDs
- **Health checks** for all services

## 🔒 Security

### Features

- **Multi-tenant isolation** with row-level security
- **RBAC** with fine-grained permissions
- **Audit logging** for all data changes
- **JWT authentication** with refresh tokens
- **OAuth/OIDC** integration (Auth0, Azure AD, Okta)
- **MFA support** with TOTP

### Compliance

- **SOC2 Type II** ready architecture
- **GDPR compliance** features
- **Data encryption** at rest and in transit
- **Regular security audits** and penetration testing

## 🤝 Contributing

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for formatting
- **Conventional Commits** for commit messages
- **Component Storybook** for UI development

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Radix UI** for accessible primitives
- **Framer Motion** for smooth animations
- **TailwindCSS** for utility-first styling
- **Prisma** for type-safe database access

## 📞 Support

- **Documentation**: [docs.aurora-grc.com](https://docs.aurora-grc.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/aurora-grc/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/aurora-grc/discussions)
- **Email**: support@aurora-grc.com

---

**Built with ❤️ by the AuroraGRC team**

*Empowering organizations to navigate risk and compliance with confidence.*
