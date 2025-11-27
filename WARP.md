# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
National Youth Policy application - a NestJS backend API using TypeScript, PostgreSQL with Drizzle ORM, and pnpm for package management.

## Technology Stack
- **Framework**: NestJS (Node.js backend framework)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Package Manager**: pnpm
- **Testing**: Jest
- **Config Management**: @itgorillaz/configify

## Common Commands

### Development
```bash
# Install dependencies
pnpm install

# Run in development mode (with watch)
pnpm run start:dev

# Run in debug mode
pnpm run start:debug

# Build for production
pnpm run build

# Run production build
pnpm run start:prod
```

### Testing
```bash
# Run unit tests
pnpm run test

# Run tests in watch mode
pnpm run test:watch

# Run e2e tests
pnpm run test:e2e

# Generate test coverage
pnpm run test:cov

# Debug tests
pnpm run test:debug
```

### Code Quality
```bash
# Lint code (with auto-fix)
pnpm run lint

# Format code with Prettier
pnpm run format
```

### Database Operations
```bash
# Generate database migrations
pnpm run db:generate

# Push schema changes to database
pnpm run db:push

# Open Drizzle Studio (database GUI)
pnpm run db:studio
```

## Architecture

### Module Structure
The application follows NestJS modular architecture:
- **AuthModule** (`src/auth/`) - Authentication and user registration
- **NinModule** (`src/nin/`) - National Identification Number verification
- Each module contains: controller, service, DTOs, and tests

### Database Layer
- **Provider**: `database.provider.ts` exports a 'DRIZZLE' provider that creates a Drizzle ORM instance with PostgreSQL connection pool
- **Schema**: Defined in `src/database/schema/` using Drizzle ORM table definitions
  - `user.schema.ts` - User registration and profile data
  - `youth.schema.ts` - Youth-specific information with foreign key to users table
- **Migrations**: Located in `src/database/migrations/`
- **Config**: Drizzle configuration in `src/database/drizzle.config.ts`

### Configuration
- Uses `@itgorillaz/configify` for type-safe configuration management
- Environment files stored in `src/config/.env.development`
- Configuration classes defined in `src/config/` with decorators (`@Configuration`, `@Value`)
- The application reads from `DATABASE_URL` environment variable for database connection

### Type System
- `DrizzleDatabase` type exported from `database.provider.ts` represents the typed database instance
- Import schema types from `src/database/schema/index.ts`

## Key Patterns

### Database Usage in Modules
To use the database in a module:
1. Import `DatabaseProviders` in module providers
2. Inject `'DRIZZLE'` token in service constructor
3. Type the injection as `DrizzleDatabase` from `database.types.ts`

### Schema Definition
- Use Drizzle ORM's table builders (`pgTable`)
- Define relations using `relations()` helper
- Export schemas from `src/database/schema/index.ts`

## Docker Configuration
The project requires two Dockerfiles (per user rules):
- **Development**: For local development with hot-reload
- **Production**: Optimized build for deployment
- These should be used by GitHub workflow files accordingly

## Environment Setup
1. Copy environment configuration to `src/config/.env.development`
2. Ensure `DATABASE_URL` is set with PostgreSQL connection string
3. Port configuration via `PORT` environment variable

## Testing Notes
- Unit tests: `*.spec.ts` files alongside source files in `src/`
- E2E tests: Located in `test/` directory with `*.e2e-spec.ts` naming
- Jest config embedded in `package.json` with rootDir set to `src/`
- E2E tests use separate config in `test/jest-e2e.json`
