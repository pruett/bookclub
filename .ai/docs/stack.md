# Technology Stack

## Frontend Framework
- **Next.js 15** - React framework with App Router
- **React 19** - UI library with latest concurrent features
- **TypeScript** - Type safety and developer experience

## Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Reusable component library built on Radix UI
- **Lucide React** - Icon library

## Database & ORM
- **PostgreSQL** - Primary database
- **Drizzle ORM** - Type-safe SQL ORM
- **Database migrations** - Managed through Drizzle

## Authentication
- **better-auth** - Modern authentication library
- **Session management** - Server-side sessions with better-auth
- **Documentation** - @.ai/docs/better-auth/installation, @.ai/docs/better-auth/basic-usage, @.ai/docs/better-auth/nextjs-integration.md, @.ai/docs/better-auth/google.md

## Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## Package Management
- **pnpm** - Fast, disk space efficient package manager

## Deployment
- **Vercel** - Hosting and deployment platform (recommended for Next.js)

## Environment Variables
- Local development: `.env.local`
- Production: Set in deployment platform

## Key Dependencies
```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^3.0.0",
  "drizzle-orm": "latest",
  "better-auth": "latest"
}
```
