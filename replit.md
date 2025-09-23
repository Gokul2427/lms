# Learning Management System (LMS)

## Overview

This is a comprehensive Learning Management System designed for colleges to teach programming courses (Python, Java, and C++). The platform provides an interactive learning environment with code execution capabilities, progress tracking, and integrated syllabus management. Students can enroll in courses, complete exercises, and track their learning progress through a modern web interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Database ORM**: Drizzle ORM for type-safe database operations and migrations
- **Authentication**: Replit's OpenID Connect (OIDC) authentication system with Passport.js
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple
- **File Structure**: Monorepo structure with shared schema between client and server

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **Schema Design**: Relational model with tables for users, courses, subtopics, exercises, enrollments, progress tracking, and submissions
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **Connection Pooling**: Neon serverless connection pooling for optimal database performance

### Authentication and Authorization
- **Provider**: Replit OIDC for seamless integration with the Replit ecosystem
- **Session Storage**: PostgreSQL-backed sessions with 7-day TTL
- **User Roles**: Role-based access control (student, teacher, admin)
- **Security**: HTTP-only cookies, CSRF protection, and secure session management

### Key Features Architecture
- **Course Management**: Hierarchical structure with courses containing subtopics and exercises
- **Code Execution**: Interactive code editor with syntax highlighting and real-time feedback
- **Progress Tracking**: Detailed analytics on exercise completion, scores, and learning milestones
- **Exercise System**: Support for both class and homework exercises with difficulty levels
- **Responsive Design**: Mobile-first approach with adaptive layouts for all screen sizes

## External Dependencies

### Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling
- **Replit Platform**: Development environment and deployment platform integration

### Authentication Services
- **Replit OIDC**: OpenID Connect authentication provider for user management
- **Passport.js**: Authentication middleware for handling OIDC flows

### UI and Styling Libraries
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library for consistent visual elements
- **React Hook Form**: Form state management with validation

### Development and Build Tools
- **TypeScript**: Static type checking for improved code quality
- **Vite**: Modern build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **Drizzle Kit**: Database migration and introspection tools

### Runtime Dependencies
- **Express.js**: Web application framework for API routes
- **React Query**: Server state management and caching
- **Date-fns**: Date manipulation and formatting utilities
- **Zod**: Runtime type validation and schema definition