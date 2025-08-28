# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.5.2 landing page for a games catalog application, built with TypeScript, React 19, and Tailwind CSS v4. The project uses shadcn/ui components and Framer Motion for animations.

## Development Commands

```bash
# Development
npm run dev          # Start development server with Turbopack at http://localhost:3000

# Build & Production
npm run build        # Build production bundle with Turbopack
npm run start        # Start production server

# Code Quality
npm run lint         # Run Biome linter
npm run format       # Format code with Biome
npx tsc --noEmit     # Type check without emitting files
```

## Architecture & Structure

### Key Technologies
- **Next.js 15.5.2** with App Router and Turbopack
- **React 19.1.0** with Server Components
- **Tailwind CSS v4** with CSS variables
- **shadcn/ui** components (New York style)
- **Biome** for linting and formatting
- **Framer Motion** for animations
- **React Hook Form** with Zod validation

### Project Structure
```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── sections/     # Landing page sections (hero, faq, etc.)
│   ├── shared/       # Reusable components
│   └── ui/           # shadcn/ui components
├── hooks/            # Custom React hooks
└── lib/              # Utilities and constants
    ├── constants/    # Static data (games, testimonials, etc.)
    └── utils.ts      # Utility functions including cn()
```

### Important Configuration
- **Path aliases**: `@/*` maps to `./src/*`
- **Biome**: Configured for Next.js and React with auto-import organization
- **TypeScript**: Strict mode enabled
- **shadcn/ui**: Components use CSS variables, New York style

### Component Patterns
- All sections are modular components exported from index files
- UI components follow shadcn/ui patterns with class-variance-authority
- Use `cn()` utility from `@/lib/utils` for className merging
- Components use Radix UI primitives for accessibility

### Development Notes
- No test framework configured yet
- Uses Geist font family
- Landing page sections follow PAS (Problem-Agitation-Solution) copywriting framework
- All components are TypeScript with strict typing