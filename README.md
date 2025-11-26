# Nicole AI

Frontend application for Nicole AI - an intelligent assistant platform built with modern React technologies and Speeki's internal packages ecosystem.

[![Node Version](https://img.shields.io/badge/node-22.20.0-green.svg)](https://nodejs.org/)
[![Package Manager](https://img.shields.io/badge/package%20manager-yarn-blue.svg)](https://yarnpkg.com/)
[![TypeScript](https://img.shields.io/badge/typescript-5.9.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/react-19.2.0-blue.svg)](https://reactjs.org/)

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v22.20.0 (use [nvm](https://github.com/nvm-sh/nvm) for version management)
- **Yarn**: Latest stable version
- **Git**: For version control

To set the correct Node.js version:

```bash
nvm use
```

---

## Installation

To run this project in development mode, you first need to set up the **Configurator** project, which provides the necessary backend services and environment configuration.

### Step 1: Setup Configurator

The Configurator project contains all backend services, environment variables, and development infrastructure required for Nicole AI to function properly.

1. Clone and setup the Configurator project following the instructions in its README:

    **Repository**: https://gitlab.integracall.com/speeki/configurator

2. Follow all setup steps in the Configurator README to ensure the backend services are running correctly.

### Step 2: Install Dependencies

Once the Configurator is running, install the project dependencies:

```bash
yarn install
```

## Tech Stack

### Core Technologies

- **React** 19.2.0 - Modern frontend framework with concurrent features
- **TypeScript** 5.9.3 - Type-safe JavaScript for enhanced developer experience
- **Vite** 7.1.9 - Lightning-fast build tool and development server
- **React Router DOM** 6.30.1 - Client-side routing solution

### State Management & Data Fetching

- **Apollo Client** 3.13.4 - GraphQL client for efficient data management
- **GraphQL** 16.11.0 - Query language for API communication
- **Apollo Upload Client** 18.0.1 - File upload support for GraphQL mutations

### Styling & UI

The project uses a **hybrid styling approach**:

- **Tailwind CSS** 4.1.14 - All custom styles within the project are written using Tailwind CSS utility classes
- **Styled Components** 6.1.19 - Used exclusively by internal Speeki packages
- **Framer Motion** 12.23.21 - Declarative animations and gestures
- **Lucide React** 0.544.0 - Modern icon library
- **Class Variance Authority** 0.7.1 - Type-safe component variant management
- **Radix UI** 1.2.3 - Accessible headless UI primitives

> **Note**: The project configuration supports both Tailwind CSS and Styled Components because layouts from `@speeki/client-admin` package use Styled Components, while all new project code uses Tailwind CSS.

### Forms & Validation

- **React Hook Form** 7.56.1 - Performant form state management
- **Yup** 1.7.1 - Schema-based validation
- **@hookform/resolvers** 5.2.2 - Integration between React Hook Form and validation libraries

### Charts & Data Visualization

- **Highcharts** 12.4.0 - Interactive charting library
- **Highcharts React Official** 3.2.3 - Official React wrapper

### Utility Libraries

- **Day.js** 1.11.18 - Lightweight date manipulation
- **Lodash ES** 4.17.21 - Modern utility functions
- **Ramda** 0.31.3 - Functional programming utilities
- **clsx** 2.1.1 - Conditional className utility
- **Tailwind Merge** 3.3.1 - Merge Tailwind classes without conflicts

### Speeki Internal Packages

This project heavily relies on Speeki's internal package ecosystem, which **only works with the Configurator setup**:

**Repository**: https://gitlab.integracall.com/speeki/packages/frontend

**Packages used**:

- `@speeki/auth` 9.0.2 - Authentication & authorization
- `@speeki/client-admin` 10.2.0 - Admin client utilities and layouts
- `@speeki/dictionary` 21.7.0 - Internationalization (i18n)
- `@speeki/feature-flags` 1.0.0 - Feature flag management
- `@speeki/frontend-sentry` 3.0.1 - Error tracking integration
- `@speeki/frontend-utils` 1.0.0 - Shared frontend utilities
- `@speeki/global-ui-components` 16.2.3 - Reusable UI components
- `@speeki/icons` 4.0.1 - Icon system
- `@speeki/react-hooks` 2.0.0 - Custom React hooks
- `@speeki/storage-manager` 1.0.0 - Local/session storage management
- `@speeki/theme` 3.0.0 - Theme configuration and styling
- `@speeki/apollo-utils` 3.1.0 - Apollo Client helpers

---

## Project Structure

### Component Architecture

Components are organized using **Atomic Design** methodology in the `src/components/` directory:

```
src/
├── components/
│   ├── ions/          # Smallest UI elements (icons, badges)
│   ├── atoms/         # Basic building blocks (buttons, inputs)
│   ├── molecules/     # Simple component groups (form fields, cards)
│   ├── organisms/     # Complex UI sections (headers, forms, tables)
│   ├── templates/     # Page-level layouts
│   └── modals/        # Modal dialogs
├── pages/             # Route-level page components
├── assets/            # Static assets (images, icons, styles)
├── hooks/             # Custom React hooks
├── stores/            # State management stores
├── utils/             # Utility functions
├── types/             # TypeScript type definitions
└── graphql/           # GraphQL queries, mutations, and generated types
```

### File Naming Conventions

- **Single-file components**: `ComponentName.tsx`
- **Multi-file components**:
    ```
    ComponentName/
    ├── ComponentName.tsx
    ├── ComponentName.types.ts (optional)
    └── ComponentName.styles.ts (optional, only for styled-components)
    ```

**Important**:

- ❌ No `index.ts` files - import directly from `.tsx` files
- ❌ No component-level README files - use JSDoc documentation instead

---

## Development Guidelines

### 1. Language

**All code documentation, comments, JSDoc, variable names, and commit messages MUST be in English.**

```typescript
// ✅ CORRECT
/**
 * Validates user input and returns formatted data
 */
const validateInput = (data: string) => { ... };

// ❌ INCORRECT
/**
 * Waliduje dane użytkownika
 */
const walidujDane = (dane: string) => { ... };
```

### 2. Component Structure

All components should follow the **Button Reference Pattern** using:

- **CVA (Class Variance Authority)** for style variants
- **CSS Variables** for dynamic colors
- **ForwardRef** for interactive components
- **TypeScript interfaces** extending HTML attributes
- **JSDoc documentation**

Example:

```typescript
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';

const buttonVariants = cva(
    ['typo-p_16_24', 'rounded-lg', 'transition-colors'],
    {
        defaultVariants: {
            variant: 'primary',
            size: 'medium',
        },
        variants: {
            variant: {
                primary: [
                    '[--btn-bg:var(--color-primary-default)]',
                    'bg-[var(--btn-bg)]',
                    'text-neutral-white',
                ],
                secondary: [
                    'bg-tertiary-background',
                    'text-text-primary',
                ],
            },
            size: {
                small: ['px-3', 'py-1.5'],
                medium: ['px-4', 'py-2'],
                large: ['px-6', 'py-3'],
            },
        },
    },
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: VariantProps<typeof buttonVariants>['variant'];
    size?: VariantProps<typeof buttonVariants>['size'];
}

/**
 * Primary button component for user interactions
 *
 * @param variant - Visual style: 'primary' | 'secondary'
 * @param size - Button size: 'small' | 'medium' | 'large'
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant, size, className, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(buttonVariants({ variant, size }), className)}
                {...props}
            />
        );
    },
);

Button.displayName = 'Button';
```

### 3. Typography System

**Always use typography classes before custom text styles**:

```css
/* Available typography classes */
/* Headers (bold by default) */
typo-h1_36_52, typo-h2_28_44, typo-h3_24_34, typo-h4_20_28, typo-h5_18_26, typo-h6_14_20

/* Body text (regular by default) */
typo-p_24_32, typo-p_18_30, typo-p_16_28, typo-p_16_24, typo-p_14_24,
typo-p_14_20, typo-p_12_20, typo-p_12_18, typo-p_12_16, typo-p_10_16

/* Special */
typo-li_16_22, typo-span_14, typo-span_12
```

```typescript
// ✅ CORRECT - Use existing typography class
<h1 className="typo-h1_36_52">Page Title</h1>
<p className="typo-p_16_24 font-semibold">Enhanced paragraph</p>

// ❌ INCORRECT - Custom text when class exists
<h1 className="text-[36px] leading-[52px] font-bold">Page Title</h1>
```

### 4. Color System

**Always use theme colors from `global.css` before hex values**:

```typescript
// ✅ CORRECT - Use theme colors
<div className="bg-primary-default text-text-primary border-neutral-dividers" />

// ❌ INCORRECT - Hardcoded hex when theme color exists
<div className="bg-[#00ec7d] text-[#1a1a1a] border-[#e5e5e5]" />
```

Common theme colors:

- Text: `text-primary`, `text-secondary`, `text-assistive`
- Backgrounds: `bg-neutral-white`, `bg-tertiary-background`, `bg-primary-background`
- Semantic: `text-semantic-error`, `text-semantic-success`, `text-semantic-warning`

### 5. Import Patterns

**Always use path aliases, never relative imports**:

```typescript
// ✅ CORRECT - Use path aliases
import { Button } from '@components/atoms/Button/Button';
import { cn } from '@assets/lib/utils';
import { useUserStore } from '@stores/userStore';
import { USER_QUERY } from '@graphql/queries/user';

// ❌ INCORRECT - Relative paths
import { Button } from '../../../components/atoms/Button/Button';
import { cn } from '../../assets/lib/utils';
```

### 6. Export Patterns

**Use named exports, avoid default exports**:

```typescript
// ✅ CORRECT - Named exports
export const Button = ({ ... }: ButtonProps) => { ... };
export interface ButtonProps { ... }
export type ButtonVariant = 'primary' | 'secondary';

// ❌ INCORRECT - Default exports
export default Button;
```

### 7. TypeScript Guidelines

- **No `React.FC`** - Use simple function syntax
- **No `any` types** - Always provide specific types
- **No `I` prefix** for interfaces
- Use union types for variants and options

```typescript
// ✅ CORRECT
export const Component = ({ title }: { title: string }) => { ... };
interface ButtonProps { variant: 'primary' | 'secondary' }

// ❌ INCORRECT
export const Component: React.FC<Props> = ({ title }) => { ... };
interface IButtonProps { variant: any }
```

### 8. State Management

Prefer computed states from props:

```typescript
// ✅ CORRECT - Computed states
const isLoading = state === 'loading';
const isDisabled = disabled || isLoading;
const hasError = !!error;

// Use functions for complex state logic
const getFieldState = () => {
    if (disabled) return 'disabled';
    if (error) return 'error';
    if (isFocused) return 'focused';
    return 'enabled';
};
```

### 9. Icon Management

All custom icons go to `src/assets/icons/`:

```typescript
// assets/icons/CustomIcon.tsx
export interface CustomIconProps {
    className?: string;
    size?: number;
}

/**
 * Custom icon description
 */
export const CustomIcon = ({ className, size = 24 }: CustomIconProps) => (
    <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="..." stroke="currentColor" />
    </svg>
);
```

### 10. Performance Optimization

Use React optimization patterns when appropriate:

```typescript
// Memoize expensive components
export const ExpensiveList = React.memo<Props>(({ items }) => {
    return <div>{/* rendering */}</div>;
});

// Memoize expensive calculations
const processedData = useMemo(() => {
    return expensiveCalculation(data);
}, [data]);

// Memoize callbacks
const handleClick = useCallback(() => {
    onItemClick(item.id);
}, [onItemClick, item.id]);
```

## Available Scripts

### Development

```bash
# Start development server
yarn start

# Start development server with custom host
yarn start --host
```

### Building

```bash
# Build for production
yarn build

# Preview production build
yarn preview
```

### Code Quality

```bash
# Run ESLint
yarn lint

# Fix ESLint errors automatically
yarn lint:fix

# Run TypeScript diagnostics
yarn lint:diagnostics

# Format code with Prettier
yarn prettier:write

# Run lint-staged (pre-commit)
yarn lint-staged
```

### Testing & Analysis

```bash
# Find dead code
yarn find-deadcode

# Analyze bundle size (interactive)
yarn analyze

# Analyze production build
yarn analyze-build

# Generate test IDs
yarn test-id
```

### GraphQL

```bash
# Generate TypeScript types from GraphQL schema
yarn apollo:types

# Watch mode for GraphQL type generation
yarn apollo:types:watch
```

### Versioning

```bash
# Create new release (follows Angular commit convention)
yarn release

# Create major release (1.0.0 -> 2.0.0)
yarn release:major

# Create minor release (1.0.0 -> 1.1.0)
yarn release:minor

# Create patch release (1.0.0 -> 1.0.1)
yarn release:patch
```

---

## Contributing

### Commit Convention

This project follows the **Angular commit convention**. All commits are validated using Commitlint and Husky pre-commit hooks.

Commit message format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semi-colons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks, dependency updates

**Example**:

```bash
git commit -m "feat(chat): add message streaming functionality"
git commit -m "fix(auth): resolve token refresh issue"
git commit -m "docs(readme): update installation instructions"
```

### Pre-commit Hooks

The project uses **Husky** and **lint-staged** to ensure code quality:

- ESLint checks
- Prettier formatting
- TypeScript type checking
- Commit message validation

### Pull Request Guidelines

1. Create a feature branch from `master`
2. Follow the coding guidelines in this README
3. Write clear, descriptive commit messages
4. Ensure all tests and linting pass
5. Update documentation if needed
6. Submit PR with detailed description

---

## Code Quality Tools

### ESLint

Configuration: `@speeki/eslint-config-frontend`

Enforces:

- TypeScript best practices
- React hooks rules
- Import order
- Code style consistency

### Prettier

Auto-formats code with:

- Tailwind CSS class sorting (via `prettier-plugin-tailwindcss`)
- Consistent code style across the project

### Knip

Detects:

- Unused files
- Unused dependencies
- Unused exports
- Dead code

---

## Environment Variables

All environment variables are managed through the **Configurator** project. No local `.env` files are needed in this repository.

Refer to the Configurator documentation for environment configuration details.

---

## Troubleshooting

### Common Issues

**Issue**: Dependencies fail to install
**Solution**: Ensure you're using Node.js v22.20.0 (`nvm use`) and have the Configurator running

**Issue**: Application can't connect to backend
**Solution**: Verify that all Configurator services are running correctly

**Issue**: GraphQL type generation fails
**Solution**: Ensure the GraphQL schema is accessible from the Configurator backend

**Issue**: Styles from Speeki packages not loading
**Solution**: Check that both Tailwind CSS and Styled Components configurations are present

---

## License

This project is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

---

## Support

For questions or issues:

1. Check the [Configurator documentation](https://gitlab.integracall.com/speeki/configurator)
2. Review the [Speeki packages documentation](https://gitlab.integracall.com/speeki/packages/frontend)
3. Contact the development team

---

**Built with** ❤️ **by the Speeki team**
