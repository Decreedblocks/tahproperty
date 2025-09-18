# TAP Property - Property Management Platform

## Overview

TAP Property is a comprehensive property management platform that provides guaranteed rental income to property owners across the UK. The system consists of a React frontend with a Node.js/Express backend, designed to handle property owner inquiries, contact form submissions, and property management services. The platform features a modern, responsive design built with shadcn/ui components and focuses on converting property owners to use their guaranteed rent service.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Hot module replacement with Vite integration

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: PostgreSQL session store with connect-pg-simple

### Authentication and Authorization
- **Session-based**: Express sessions with PostgreSQL session store
- **User Management**: Basic user creation and authentication system
- **Security**: CSRF protection and secure session configuration

### External Dependencies

#### Database Services
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database toolkit (drizzle-orm, drizzle-zod)

#### Email Services  
- **SendGrid**: Email delivery service (@sendgrid/mail) - currently using mock implementation
- **Email Features**: Contact form notifications, automated responses

#### UI and Styling
- **Radix UI**: Headless UI component library (@radix-ui/*)
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component system with consistent theming

#### Development Tools
- **Replit Integration**: Development environment plugins for error handling and debugging
- **TypeScript**: Full type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

#### Form and Data Handling
- **React Hook Form**: Performant form library with validation
- **Zod**: Schema validation for forms and API endpoints
- **TanStack Query**: Server state management with caching and synchronization

The system is designed as a modern, full-stack TypeScript application with a focus on type safety, developer experience, and scalable architecture. The contact form serves as the primary lead generation tool, with email notifications sent to the business for follow-up.