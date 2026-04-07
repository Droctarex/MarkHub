# Contributing to MarkHub

## Development Workflow

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Run tests: `pnpm test`
4. Format code: `pnpm format`
5. Commit with descriptive messages
6. Push and create a Pull Request

## Code Standards

- Follow the existing code style
- Use TypeScript for type safety
- Write tests for new features
- Update documentation as needed

## Testing

Run tests across all packages:
```bash
pnpm test
```

Run tests for a specific package:
```bash
pnpm --filter @markhub/api test
```
