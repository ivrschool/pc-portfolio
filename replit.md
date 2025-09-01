# Pankaj Kumar Portfolio - AI Assistant

## Overview

This is a full-stack portfolio application showcasing Pankaj Kumar's professional background as an AI Delivery Manager. The application features an AI-powered chat interface that can answer questions about Pankaj's experience, skills, and capabilities using Agentic RAG (Retrieval-Augmented Generation) technology. The system is designed to serve as an interactive resume and interview platform, allowing potential employers or collaborators to engage with Pankaj's professional profile in a conversational manner.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using modern React with TypeScript, implementing a component-based architecture:
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state and React hooks for local state
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
The backend follows a hybrid approach with both Node.js/Express and Python services:
- **Node.js Server**: Express.js serving as the main API gateway and static file server
- **Python Services**: FastAPI-based microservices for AI processing and GitHub integration
- **API Design**: RESTful endpoints with JSON communication
- **Process Management**: Child process spawning for Python service integration
- **Development Tools**: Hot module replacement and error overlay for development

### Data Storage Solutions
The application uses PostgreSQL with Drizzle ORM for type-safe database operations:
- **Database**: PostgreSQL with UUID primary keys
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Neon Database serverless PostgreSQL
- **Fallback Storage**: In-memory storage implementation for development/testing

### AI and Chat Architecture
The core AI functionality is built using LangGraph for orchestrated agent workflows:
- **AI Framework**: LangChain/LangGraph for Agentic RAG implementation
- **Vector Database**: ChromaDB for knowledge base embeddings
- **LLM Integration**: OpenAI GPT models with custom prompt engineering
- **Knowledge Sources**: JSON-based resume data and prompt templates
- **Chat Flow**: Multi-stage pipeline including query understanding, knowledge search, response generation, and validation

### Authentication and Session Management
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple
- **Session Schema**: JSON-based message storage with timestamps
- **User Management**: Basic user schema with username/password fields (currently unused)

## External Dependencies

### Third-Party Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **OpenAI API**: GPT models for natural language processing and response generation
- **GitHub API**: Repository statistics and contribution data fetching

### Key NPM Packages
- **Frontend**: React, Wouter, TanStack Query, Tailwind CSS, Radix UI components
- **Backend**: Express.js, Drizzle ORM, Drizzle Kit for database operations
- **AI/ML**: Custom Python services using FastAPI, LangChain, ChromaDB, OpenAI client

### Python Dependencies
- **FastAPI**: High-performance API framework for AI services
- **LangChain/LangGraph**: Agent orchestration and RAG implementation
- **ChromaDB**: Vector database for semantic search capabilities
- **OpenAI**: Official OpenAI client for model interactions
- **Additional**: NumPy, Pandas for data processing, aiofiles for async file operations

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript compiler for type checking
- **Development**: Replit-specific plugins for cloud development environment
- **Process Management**: Child process spawning for Python service integration

### Protocol Support
- **MCP (Model Context Protocol)**: Integration capability for external AI systems
- **RESTful APIs**: Standard HTTP/JSON communication protocols
- **WebSocket Ready**: Architecture supports real-time communication upgrades