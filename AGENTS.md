# AGENTS.md - Valentine's Next.js App

## Build/Lint/Test Commands

```bash
# Development
bun dev                  # Start dev server on localhost:3000

# Build
bun run build            # Production build (static export for Vercel)
bun start                # Start production server

# Linting
bun run lint             # Run ESLint

# Testing (if Jest/Vitest added later)
bun test                 # Run all tests
bun test <pattern>       # Run single test file (e.g., bun test Button)

# Dependencies
bun install              # Install dependencies
bun add <package>        # Add a dependency
bun add -d <package>     # Add a dev dependency
```

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Deployment**: Vercel (static export)
- **Styling**: CSS Modules / Tailwind (to be configured)
- **Language**: TypeScript

## Code Style Guidelines

### TypeScript
- Use strict mode
- Prefer `interface` over `type` for object shapes
- Explicit return types on exported functions
- No `any` types - use `unknown` when type is uncertain

### Imports
- Use absolute imports with `@/` prefix
- Group imports: React/Next → third-party → internal
- Order within groups: alphabetical

```typescript
import { useState } from 'react';
import Image from 'next/image';

import { Button } from '@/components/Button';
import { cn } from '@/lib/utils';
```

### Formatting
- 2 space indentation
- Single quotes for strings
- Semicolons required
- Max line length: 100 characters
- Trailing commas in multi-line objects/arrays

### Naming Conventions
- **Components**: PascalCase (e.g., `LoveLetter.tsx`)
- **Files**: PascalCase for components, camelCase for utilities
- **Functions**: camelCase (e.g., `handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE
- **Types/Interfaces**: PascalCase with descriptive names

### Component Structure
```typescript
interface Props {
  title: string;
  onConfirm: () => void;
}

export function ValentineCard({ title, onConfirm }: Props) {
  return (
    <div className={styles.card}>
      <h1>{title}</h1>
    </div>
  );
}
```

### Error Handling
- Use Error Boundaries for component errors
- Handle async errors with try/catch
- Log errors to console for debugging
- Display user-friendly error messages

### CSS/Styling
- Use CSS Modules for component styles (`Component.module.css`)
- Global styles in `globals.css`
- CSS variables for theme colors in `:root`
- Mobile-first responsive design

### Performance
- Use `next/image` for optimized images
- Lazy load below-fold content
- Minimize JavaScript bundle size
- Use `will-change` sparingly for animations

## Project Structure

```
app/
├── page.tsx              # Home page (main valentine ask)
├── layout.tsx            # Root layout
├── globals.css           # Global styles
├── components/           # Reusable components
│   ├── ValentineCard/
│   │   ├── index.tsx
│   │   └── ValentineCard.module.css
│   └── ui/               # Shared UI components
├── lib/                  # Utility functions
└── types/                # TypeScript types
public/                   # Static assets
```

## Deployment Checklist

- [ ] All TypeScript errors resolved
- [ ] `bun run build` succeeds
- [ ] No console errors in dev tools
- [ ] Responsive on mobile devices
- [ ] Images optimized and loading
- [ ] Environment variables set in Vercel (if needed)

## Valentine's Theme

- Primary color: Red/Pink (#ff4d6d, #ffb3c6)
- Secondary: White/cream backgrounds
- Fonts: Elegant, romantic (cursive headings)
- Animations: Hearts, gentle transitions
- Tone: Sweet, personal, sincere
