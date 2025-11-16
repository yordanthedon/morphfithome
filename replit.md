# MorphFit - Product Landing Page

## Overview

MorphFit is a premium e-commerce landing page for a revolutionary wardrobe-to-fitness-system product. The application is a full-stack web platform built with React, Express, and PostgreSQL that showcases the product and handles customer contact submissions and purchase orders. The design emphasizes a premium, Apple-inspired aesthetic with a focus on product presentation and user journey optimization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (no dependencies on React Router)

**UI Component System**
- shadcn/ui component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows "New York" style variant from shadcn/ui
- Custom CSS variables for theming (light mode focused) with HSL color system
- Typography: Inter font family for modern, clean aesthetic
- Layout primitives based on Tailwind spacing units (4, 6, 8, 12, 16, 20, 24)

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management and API communication
- React Hook Form with Zod for form validation and type-safe form handling
- Custom query client with fetch-based API requests (no axios dependency)

**Page Structure**
- Home: Full-screen hero with product showcase, features grid, stats section
- Product: Image gallery, specifications, configuration builder with real-time pricing
- About: Company story, values, timeline
- Contact: Form submission with validation
- Purchase: Multi-step order form with product customization
- 404: Custom not-found page

### Backend Architecture

**Server Framework**
- Express.js for REST API routing and middleware
- TypeScript for type safety across the stack
- Custom middleware for request logging and JSON body parsing with raw body capture

**API Design**
- RESTful endpoints under `/api` namespace
- Contact submissions: POST `/api/contact`, GET `/api/contact`
- Purchase orders: POST `/api/purchase`, GET `/api/purchase`, GET `/api/purchase/:id`
- Zod schema validation on all incoming request bodies
- Structured error responses with appropriate HTTP status codes

**Development & Production Setup**
- Vite middleware integration in development for HMR and SSR capabilities
- Static file serving for production builds
- Environment-based configuration (NODE_ENV detection)
- Custom logging system with timestamps for API requests

**Data Layer Architecture**
- Abstract storage interface (`IStorage`) for data persistence flexibility
- In-memory storage implementation (`MemStorage`) for development/testing
- PostgreSQL schema defined with Drizzle ORM (ready for production database)
- UUID-based primary keys for all entities

### Database Schema

**ORM & Migrations**
- Drizzle ORM for type-safe database queries and schema management
- Drizzle Kit for schema migrations and database push operations
- Neon serverless PostgreSQL driver for production deployments

**Tables**

*contact_submissions*
- id (varchar, primary key, UUID)
- name (text, required)
- email (text, required, validated)
- phone (text, optional)
- message (text, required)

*purchase_orders*
- id (varchar, primary key, UUID)
- customerName (text, required)
- customerEmail (text, required, validated)
- customerPhone (text, required)
- address, city, state, zipCode (text fields, required)
- Product add-ons (boolean flags): resistanceBands, yogaMatStorage, mirrorUpgrade, ledLighting
- totalPrice (integer, required)

**Schema Validation**
- Shared Zod schemas between frontend and backend via `shared/schema.ts`
- Automatic TypeScript type inference from Drizzle schemas
- Insert schemas exclude auto-generated fields (id)
- Custom validation rules (email format, minimum lengths, phone numbers)

## External Dependencies

### UI & Component Libraries
- **@radix-ui/react-***: 20+ Radix UI primitives for accessible component foundation
- **shadcn/ui**: Component collection configured via `components.json`
- **class-variance-authority**: Component variant management
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library for consistent iconography
- **embla-carousel-react**: Image carousel for product gallery

### Forms & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Zod resolver integration
- **zod**: Schema validation and type inference
- **drizzle-zod**: Drizzle to Zod schema conversion

### Database & Storage
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **drizzle-orm**: TypeScript ORM
- **connect-pg-simple**: PostgreSQL session store (configured but not actively used)

### Development Tools
- **@replit/vite-plugin-***: Replit-specific development plugins (cartographer, dev banner, runtime error modal)
- **tsx**: TypeScript execution for development server
- **esbuild**: Production server bundling

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx** & **tailwind-merge**: Conditional className composition
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing library

### Build Configuration
- PostCSS with Tailwind and Autoprefixer
- Path aliases configured: `@/` (client/src), `@shared/` (shared), `@assets/` (attached_assets)
- TypeScript strict mode with ESNext module resolution