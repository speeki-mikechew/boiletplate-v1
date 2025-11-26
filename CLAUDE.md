# Nicole AI Frontend

Enterprise-grade React frontend application for Nicole AI - an intelligent assistant platform built with modern React technologies and Speeki's internal package ecosystem.

## Quick Reference

### Essential Commands

```bash
# Development
yarn start                    # Start dev server (port 3000)
yarn build                    # TypeScript compile + Vite production build
yarn preview                  # Preview production build

# Code Quality
yarn lint                     # Run ESLint
yarn lint:fix                 # Auto-fix ESLint errors
yarn prettier:write           # Format code with Prettier
yarn lint:diagnostics         # Run TypeScript diagnostics

# GraphQL
yarn apollo:types             # Generate TypeScript types from GraphQL schema
yarn apollo:types:watch       # Watch mode for GraphQL generation

# Analysis
yarn find-deadcode            # Detect unused code with Knip
yarn analyze                  # Bundle size visualization
```

### No Tests Configured

This project currently has no automated test suite. Quality assurance relies on:
- TypeScript strict mode
- ESLint with `@speeki/eslint-config-frontend`
- Prettier formatting
- Pre-commit hooks via Husky

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + TypeScript 5.9 |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 (project) + Styled Components (Speeki packages) |
| State/Data | Apollo Client 3 + GraphQL |
| Forms | React Hook Form + Yup validation |
| Routing | React Router DOM 6 |
| UI Components | Radix UI + CVA + Framer Motion |
| Charts | Highcharts |

### Speeki Internal Packages

The project heavily relies on Speeki enterprise packages:
- `@speeki/auth` - Authentication & authorization
- `@speeki/client-admin` - Admin utilities
- `@speeki/dictionary` - Internationalization (i18n)
- `@speeki/feature-flags` - Feature flag management
- `@speeki/frontend-sentry` - Error tracking
- `@speeki/global-ui-components` - Shared UI components
- `@speeki/theme` - Theme system

## Architecture

### Directory Structure

```
src/
├── App/                 # App root, providers, initialization
├── assets/              # Static resources, icons, fonts, utilities
│   └── lib/utils.ts     # cn() helper for class merging
├── boot/                # Apollo client setup, reactive variables
├── components/          # Atomic Design component hierarchy
│   ├── ions/            # Global styles, typography, fonts
│   ├── atoms/           # Basic UI elements
│   ├── molecules/       # Component groups (Button, TextField, etc.)
│   ├── organisms/       # Complex sections (ChatView, WelcomeScreen)
│   ├── templates/       # Page layouts
│   └── modals/          # Modal components
├── pages/               # Route-level page components
├── services/            # Business logic (Auth, Routing, Sentry)
├── graphql/             # Apollo setup, queries, mutations, generated types
├── types/               # TypeScript definitions
├── shared/              # Constants, validations, messages
└── utils/               # Helper functions
```

### Path Aliases

```typescript
@assets/*      → src/assets/*
@boot/*        → src/boot/*
@components/*  → src/components/*
@pages/*       → src/pages/*
@services/*    → src/services/*
@shared/*      → src/shared/*
@graphql/*     → src/graphql/*
@@types/*      → src/types/*
```

## Coding Standards

**Detailed rules are in `.claude/claude.md`**. Key points:

### Must Follow

1. **Language**: All code, comments, JSDoc in ENGLISH only
2. **No index.ts files**: Import directly from `.tsx` files
3. **Named exports only**: No default exports
4. **No React.FC**: Use simple function syntax
5. **Typography first**: Use `typo-*` classes before custom text styles
6. **Theme colors first**: Use CSS variables before hex values
7. **CVA for variants**: Use Class Variance Authority for component variants
8. **ForwardRef**: Required for interactive components

### Component Pattern

Reference component: `src/components/molecules/Button/Button.tsx`

```typescript
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';

const componentVariants = cva(['base-styles'], {
  variants: { size: { small: ['...'], medium: ['...'] } },
  defaultVariants: { size: 'medium' },
});

interface Props extends React.HTMLAttributes<HTMLElement> {
  size?: VariantProps<typeof componentVariants>['size'];
}

/**
 * Component description
 * @param size - Size variant
 */
export const Component = React.forwardRef<HTMLElement, Props>(
  ({ className, size, ...props }, ref) => (
    <div className={cn(componentVariants({ size }), className)} ref={ref} {...props} />
  ),
);
Component.displayName = 'Component';
```

### Typography Classes

```css
/* Headers */
.typo-h1_36_52, .typo-h2_28_44, .typo-h3_24_34, .typo-h4_20_28, .typo-h5_18_26, .typo-h6_14_20

/* Body */
.typo-p_24_32, .typo-p_18_30, .typo-p_16_28, .typo-p_16_24, .typo-p_14_24,
.typo-p_14_20, .typo-p_12_20, .typo-p_12_18, .typo-p_12_16, .typo-p_10_16
```

### Theme Colors

```css
/* Text */
.text-text-primary, .text-text-secondary, .text-text-assistive

/* Backgrounds */
.bg-neutral-white, .bg-tertiary-background, .bg-primary-background

/* Semantic */
.text-semantic-error, .text-semantic-success
```

## Git Workflow

### Commit Convention (Angular)

```
feat(scope): add new feature
fix(scope): bug fix
docs(scope): documentation
style(scope): formatting
refactor(scope): code restructure
perf(scope): performance
test(scope): tests
chore(scope): maintenance
```

### Pre-commit Hooks

- **lint-staged**: Prettier + ESLint + TypeScript diagnostics
- **commitlint**: Validates commit message format

## Environment Variables

Required variables (see `.env.example`):

```bash
# GraphQL API
REACT_APP_GRAPHQL=<graphql-endpoint>

# Authentication (Microsoft SSO)
REACT_APP_SSO_CLIENT_ID=<client-id>
REACT_APP_SSO_AUTHORITY=<authority-url>
REACT_APP_SSO_REDIRECT_URL=<redirect-url>

# Error Tracking
REACT_APP_SENTRY_DSN=<sentry-dsn>

# Feature Flags
REACT_APP_UNLEASH_URL=<unleash-url>
REACT_APP_UNLEASH_CLIENT_KEY=<client-key>
```

## Key Files

| File | Purpose |
|------|---------|
| `src/main.tsx` | Application entry point |
| `src/App/AppInitializer.tsx` | Provider setup (Apollo, Theme, Feature Flags) |
| `src/services/RouteService/router.tsx` | React Router configuration |
| `src/graphql/cache.ts` | Apollo InMemoryCache configuration |
| `src/graphql/links.ts` | Apollo Link chain setup |
| `src/components/ions/global.css` | Global styles, theme CSS variables |
| `schema.graphql` | GraphQL schema (504KB) |
| `codegen.ts` | GraphQL code generation config |

## Dependencies

- **Node**: 22.20.0 (see `.nvmrc`)
- **Package Manager**: Yarn
- **NPM Registry**: Speeki private registry (see `.npmrc`)

## Notes

- Requires Configurator backend services for full functionality
- Uses Docker multi-stage builds for production
- Nginx serves production builds on port 3000
