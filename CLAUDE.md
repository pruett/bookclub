# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Vision

IMPORTANT: Refer to @.ai/docs/vision.md for project vision and goals.

## Next.js Best Practices

IMPORTANT: Always refer to @.ai/docs/best-practices.md to ensure guidelines, standards, and best practices are being followed.

## Development Commands

- **Development server**: `pnpm run dev` (uses Turbopack for faster builds)
- **Build**: `pnpm run build`
- **Linting**: `pnpm run lint`
- **Database studio**: `pnpm run db:studio` (Drizzle Studio for database inspection)
- **Database push**: `pnpm run db:push` (push schema changes to database)

## Architecture Overview

This is a **book club application** built with:

- **Framework**: Next.js 15 (App Router) with React 19
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: better-auth with Google OAuth
- **Payments**: Stripe integration via @better-auth/stripe
- **UI**: Tailwind CSS with Radix UI components
- **Email**: Resend (configured but not fully implemented)

### Core Domain Models

The application centers around **book club functionality** with these key entities:

1. **Users** (`user` table) - Members with Stripe integration
2. **Books** (`books` table) - Monthly featured books with metadata
3. **Readers** (`readers` table) - User-book relationships tracking reading progress
4. **Comments** (`comments` table) - Rich commenting system with metadata types:
   - `progress` - Reading progress updates
   - `theme` - Thematic discussions
   - `question` - Questions and discussions
   - `highlight` - Book highlights and quotes
5. **Comment Reactions** (`comment_reactions` table) - Like/helpful/insightful reactions
6. **Subscriptions** - Stripe-managed membership tiers ("journeyman", "master")

### Authentication & Subscriptions

- **Auth Provider**: Google OAuth only (email/password disabled)
- **Session Management**: better-auth with database sessions
- **Subscription Plans**:
  - "journeyman" (7-day free trial)
  - "master"
- **Stripe Integration**: Full webhook handling for subscription lifecycle

### Key Features in Development

The codebase shows active development of:
- Book club membership management
- Reading progress tracking with rich metadata
- Multi-type commenting system for book discussions
- Subscription-based access control
- Monthly featured book rotation

### Database Management

- Uses Drizzle ORM with PostgreSQL
- Schema defined in `src/db/schema.ts`
- Migrations stored in `src/db/migrations/`
- Multiple seeding scripts for different data sets
- Comprehensive indexing for performance

- Avoid relative imports and always use absolute `import` syntax with tsconfig alias when importing modules (e.g "@/components/user/server" instead of "./server")