# Backend API Documentation

## Setup

See main [README](../../README.md) for project setup.

## Architecture

- **Framework**: NestJS
- **ORM**: TypeORM (PostgreSQL) + Mongoose (MongoDB)
- **Auth**: JWT with Passport
- **Queue**: BullMQ with Redis
- **Logging**: Pino

## Development

```bash
npm run dev
```

## Testing

```bash
npm run test
npm run test:e2e
```
