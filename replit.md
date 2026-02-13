# Multiple Disease Prediction System

## Overview

This is a **Multiple Disease Prediction System** — a full-stack web application that predicts the likelihood of **Diabetes**, **Heart Disease**, and **Liver Disease** using machine learning models. It includes:

- Disease-specific prediction forms where users enter clinical parameters
- A Python-based ML prediction engine (Gradient Boosting baseline, with plans for XGBoost and SVM)
- An AI-powered medical chatbot using Google Gemini for health-related queries
- Prediction history stored in PostgreSQL
- A polished clinical-themed UI with dark mode support

The project is designed as an academically strong final-year engineering project with industry-aligned architecture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React + Vite)

- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: `wouter` (lightweight client-side router) with routes: `/`, `/diabetes`, `/heart`, `/liver`
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack React Query for server state; local React state for form results
- **Forms**: react-hook-form with zod validation (via `@hookform/resolvers`)
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode), custom clinical aesthetic using Fraunces + IBM Plex Sans fonts
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`
- **Layout**: Sidebar-based app shell (`AppSidebar`) with disease navigation items

### Backend (Express + Node.js)

- **Framework**: Express.js running on Node.js with TypeScript (via `tsx`)
- **API Pattern**: RESTful JSON APIs defined in `shared/routes.ts` with Zod schemas for request/response validation
- **Key Endpoints**:
  - `POST /api/predict/diabetes` — diabetes risk prediction
  - `POST /api/predict/heart` — heart disease prediction
  - `POST /api/predict/liver` — liver disease prediction
  - `POST /api/chat` — medical chatbot (Gemini)
  - `GET/POST/DELETE /api/conversations/*` — chat conversation CRUD (Replit AI integration)
  - `POST /api/generate-image` — image generation (Replit AI integration)
- **ML Integration**: The Express server spawns a Python child process (`python/predictor.py`) via `child_process.spawn`, passing disease type as CLI arg and input data via stdin JSON. The Python script returns prediction results via stdout JSON.
- **Dev Server**: Vite dev server middleware is injected into Express for HMR during development
- **Production**: Client is built to `dist/public`, server is bundled with esbuild to `dist/index.cjs`

### Python ML Engine

- **Location**: `python/predictor.py`
- **Current State**: Baseline heuristic risk scoring (sigmoid-based) — not yet using trained model artifacts
- **Design**: Reads JSON from stdin, outputs JSON to stdout. Supports `diabetes`, `heart`, and `liver` disease types via CLI argument
- **Future**: Designed to be replaced with trained scikit-learn/XGBoost model artifacts loaded via joblib

### Database (PostgreSQL + Drizzle ORM)

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (main tables), `shared/models/chat.ts` (conversation tables)
- **Tables**:
  - `users` — basic user accounts (id, username, password)
  - `diabetes_predictions` — stores diabetes prediction inputs + results
  - `heart_predictions` — stores heart prediction inputs + results
  - `liver_predictions` — stores liver prediction inputs + results
  - `chat_messages` — stores chatbot messages
  - `conversations` — chat conversation metadata
  - `messages` — chat messages linked to conversations
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)
- **Connection**: `pg.Pool` using `DATABASE_URL` environment variable
- **Storage Layer**: `server/storage.ts` implements `IStorage` interface with `DatabaseStorage` class

### Shared Code

- `shared/schema.ts` — Drizzle table definitions and Zod insert schemas (shared between frontend and backend)
- `shared/routes.ts` — API contract definitions with Zod schemas for inputs and responses
- `shared/models/chat.ts` — Chat/conversation table definitions

### Build & Scripts

- `npm run dev` — starts development server with Vite HMR
- `npm run build` — builds client (Vite) + server (esbuild) to `dist/`
- `npm run start` — runs production build
- `npm run db:push` — pushes Drizzle schema to PostgreSQL

### Replit AI Integrations

Located in `server/replit_integrations/`:
- **Chat** (`chat/`) — Gemini-powered conversational AI with conversation persistence
- **Image** (`image/`) — Gemini image generation endpoint
- **Batch** (`batch/`) — Batch processing utilities with rate limiting and retries

These use Replit's AI Integrations service with `AI_INTEGRATIONS_GEMINI_API_KEY` and `AI_INTEGRATIONS_GEMINI_BASE_URL` environment variables.

## External Dependencies

### Required Environment Variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (required) |
| `GOOGLE_API_KEY` | Google Gemini API key for the medical chatbot |
| `AI_INTEGRATIONS_GEMINI_API_KEY` | Replit AI Integrations Gemini key |
| `AI_INTEGRATIONS_GEMINI_BASE_URL` | Replit AI Integrations base URL |

### Key Third-Party Services

- **PostgreSQL** — Primary database for all persistent data
- **Google Gemini** (gemini-1.5-flash) — Powers the medical assistant chatbot with a system instruction restricting it to medical queries only
- **Replit AI Integrations** — Provides Gemini-compatible API for chat and image generation without separate API keys

### Key NPM Dependencies

- `express` — HTTP server
- `drizzle-orm` + `drizzle-kit` — Database ORM and migrations
- `pg` — PostgreSQL client
- `zod` + `drizzle-zod` — Schema validation
- `@google/generative-ai` — Gemini AI SDK
- `@tanstack/react-query` — Server state management
- `react-hook-form` — Form handling
- `wouter` — Client-side routing
- `tailwindcss` — Utility-first CSS
- `shadcn/ui` components (Radix UI primitives)

### Python Dependencies

- Python 3 runtime (must be available as `python3` on PATH)
- Standard library only (currently no pip dependencies; future: scikit-learn, xgboost, joblib)

### Testing

- `pytest` — Python test framework (tests in `tests/`)
- Tests hit the running Express server's API endpoints for integration testing