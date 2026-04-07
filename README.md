# MarkHub

All-in-one platform for managing SEO, Social Media, Email Campaigns, and Calendar scheduling.

## 📁 Project Structure

```
markhub/
├── apps/
│   ├── api/                 # NestJS Backend API
│   ├── web/                 # Next.js Frontend
│   └── worker/              # BullMQ Worker Process
├── packages/
│   ├── shared-types/        # Shared TypeScript types
│   ├── ui-components/       # Reusable React components
│   └── utils/               # Shared utilities
├── .github/workflows/       # CI/CD pipelines
└── docker-compose.yml       # Docker composition
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- PostgreSQL 14+
- MongoDB 5+
- Redis 6+

### Installation

1. Clone the repository:
```bash
git clone <repository>
cd markhub
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Start development servers:
```bash
pnpm dev
```

Individual services:
```bash
pnpm api     # Backend on http://localhost:3001
pnpm web     # Frontend on http://localhost:3000
pnpm worker  # Worker process
```

## 🏗️ Architecture

- **Backend**: NestJS with PostgreSQL + MongoDB
- **Frontend**: Next.js with React Query + Zustand
- **Worker**: BullMQ for async job processing
- **Monorepo**: Turborepo for build orchestration

## 📚 Documentation

See individual app READMEs:
- [Backend Documentation](apps/api/README.md)
- [Frontend Documentation](apps/web/README.md)
- [Worker Documentation](apps/worker/README.md)

## 📝 License

This project is licensed under the MIT License.
