# Portfolio Application

## Overview

This is a modern personal portfolio application for G Gokul, a full-stack developer and AI engineer. The portfolio showcases skills in AI/LLM development, MERN stack development, and prompt engineering. It features a React frontend with shadcn/ui components, an Express.js backend, and PostgreSQL database integration using Drizzle ORM. The application includes sections for about, skills, projects, and contact functionality with a responsive design and dark/light theme support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Animations**: Framer Motion for smooth animations and transitions
- **State Management**: TanStack Query for server state management and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Theme System**: Custom theme provider supporting light/dark modes with persistent storage

### Backend Architecture
- **Framework**: Express.js with TypeScript for API development
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas for runtime type validation and API request/response validation
- **Development**: Hot module replacement with Vite in development mode
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Logging**: Request/response logging middleware for API monitoring

### Data Storage
- **Primary Database**: PostgreSQL configured via Neon Database (serverless)
- **ORM**: Drizzle ORM with automatic schema generation and migrations
- **Schema Design**: 
  - Users table for potential authentication features
  - Contacts table for storing contact form submissions
  - UUID primary keys with automatic generation
- **Development Fallback**: In-memory storage implementation for development/testing

### API Design
- **Architecture**: RESTful API following standard HTTP methods and status codes
- **Endpoints**:
  - `POST /api/contact` - Contact form submission with validation
  - `GET /api/contacts` - Retrieve all contact submissions (admin functionality)
- **Validation**: Input validation using Zod schemas with detailed error responses
- **Error Handling**: Consistent error response format with appropriate HTTP status codes

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL database toolkit and ORM
- **@tanstack/react-query**: Server state management and data fetching
- **framer-motion**: Animation library for React components
- **wouter**: Minimalist routing library for React

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Utility for creating type-safe component variants
- **lucide-react**: Icon library with consistent design and accessibility

### Development Tools
- **vite**: Fast build tool and development server with HMR support
- **tsx**: TypeScript execution engine for Node.js development
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

### Form Handling and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation

### Build and Deployment
- **esbuild**: Fast JavaScript bundler for production builds
- **drizzle-kit**: CLI tools for database migrations and schema management
- **typescript**: Static type checking and enhanced developer experience