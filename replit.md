# Workshop Landing Page

## Overview

An Arabic RTL (right-to-left) landing page for a coaching workshop. The application displays educational content including video embeds from YouTube and downloadable resources like audio files and presentations. Built as a full-stack TypeScript application with React frontend and Express backend, designed with an RTL-first approach for Arabic content consumption.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with hot module replacement
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **State Management**: TanStack React Query for server state
- **RTL Support**: Full Arabic RTL layout with Cairo font from Google Fonts

The frontend follows a single-page application pattern with the landing page as the primary view. Component structure uses shadcn/ui primitives built on Radix UI for accessible, unstyled components.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: Node.js with tsx for development, esbuild for production bundling
- **API Pattern**: RESTful routes prefixed with `/api`

The backend serves as a static file server in production and provides API endpoints. Development mode uses Vite middleware for HMR.

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains database table definitions
- **Current Schema**: Basic users table with id, username, and password fields
- **In-Memory Fallback**: `MemStorage` class provides in-memory storage when database isn't needed

The storage layer uses an interface pattern (`IStorage`) allowing easy swapping between in-memory and database implementations.

### Build System
- **Development**: `tsx` runs TypeScript directly with Vite dev server
- **Production**: Custom build script using esbuild for server and Vite for client
- **Output**: Server bundle in `dist/index.cjs`, client assets in `dist/public`

## External Dependencies

### Third-Party Services
- **YouTube**: Video embeds via iframe for workshop content
- **Google Fonts**: Cairo font family for Arabic typography

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration and schema push via `db:push` command

### UI Component Libraries
- **Radix UI**: Full suite of accessible primitives (dialogs, dropdowns, tabs, etc.)
- **shadcn/ui**: Pre-configured component styling with Tailwind CSS
- **Lucide React**: Icon library

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-zod`: Database ORM and schema validation
- `class-variance-authority`: Component variant styling
- `embla-carousel-react`: Carousel functionality
- `react-day-picker`: Date picker component
- `vaul`: Drawer component