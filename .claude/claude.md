# Nicole AI Project - Claude Code Rules

This file contains coding standards and patterns for the Nicole AI project.
All AI code generation must follow these rules strictly.

---

## 🌍 CRITICAL RULE #1: LANGUAGE

**ALL code documentation, comments, JSDoc, README files, variable names MUST be in ENGLISH ONLY.**

- ✅ JSDoc, comments, error messages: **ENGLISH ONLY**
- ❌ NEVER use Polish or any other language in code/documentation

---

## 📁 CRITICAL RULE #2: FILE STRUCTURE

### Preferred: SIMPLIFIED STRUCTURE

```
src/components/
├── ComponentName.tsx          # Component with direct export
└── AnotherComponent.tsx       # Each component in separate file
```

### Complex structure (ONLY for multi-file components):

```
src/components/ComponentName/
├── ComponentName.tsx          # Main component
├── ComponentName.types.ts     # Types (optional)
└── ComponentName.styles.ts    # Styled-components (optional)
```

### ⚠️ FORBIDDEN PRACTICES:

- ❌ **NO `index.ts` files** - import directly from `.tsx`
- ❌ **NO `README.md` files** for components - use JSDoc
- ❌ **NO excessive comments** - code should be self-documenting
- ❌ **NO `React.FC`** - use simple function syntax

### Component syntax:

```typescript
// ✅ CORRECT
export const Button = ({ children, onClick }: ButtonProps) => {
    return <button onClick={onClick}>{children}</button>;
};

// ❌ INCORRECT
export const Button: React.FC<ButtonProps> = ({ children, onClick }) => {
    return <button onClick={onClick}>{children}</button>;
};
```

---

## 🎨 CRITICAL RULE #3: TYPOGRAPHY CLASSES

**ALWAYS use typography classes BEFORE custom text styles:**

### Process:

1. Analyze design text style (font-size, line-height, weight)
2. CHECK if it matches existing typography class
3. IF match exists → use ONLY the class
4. IF partial match → use class + override
5. NEVER use custom text when class exists

### Available classes:

```css
/* Headers (bold by default) */
.typo-h1_36_52, .typo-h2_28_44, .typo-h3_24_34, .typo-h4_20_28, .typo-h5_18_26, .typo-h6_14_20

/* Body (regular by default) */
.typo-p_24_32, .typo-p_18_30, .typo-p_16_28, .typo-p_16_24, .typo-p_14_24,
.typo-p_14_20, .typo-p_12_20, .typo-p_12_18, .typo-p_12_16, .typo-p_10_16

/* Special */
.typo-li_16_22, .typo-span_14, .typo-span_12
```

### Examples:

```css
/* ✅ CORRECT */
.typo-h1_36_52                      /* Use existing class */
.typo-p_16_24 font-semibold         /* Override weight when needed */

/* ❌ INCORRECT */
.text-[36px] leading-[52px] font-bold    /* When typo-h1_36_52 exists */
```

---

## 🎨 CRITICAL RULE #4: COLOR SYSTEM

**ALWAYS use theme colors BEFORE hex colors:**

### Process:

1. CHECK available colors in `global.css` (CSS variables)
2. ONLY if no match → use hex
3. NEVER use hex if theme color exists

### Common theme colors:

```css
/* Text */
.text-text-primary, .text-text-secondary, .text-text-assistive

/* Backgrounds */
.bg-neutral-white, .bg-tertiary-background, .bg-primary-background

/* Accents */
.text-tertiary-default, .border-neutral-dividers

/* Semantic */
.text-semantic-error, .text-semantic-success
```

### Examples:

```css
/* ✅ CORRECT */
.bg-primary-default           /* Instead of bg-[#00ec7d] */
.text-semantic-error          /* Instead of text-[#ff3131] */

/* ❌ INCORRECT */
.bg-[#00ec7d]                 /* When bg-primary-default exists */
```

---

## 🎯 CRITICAL RULE #5: REFERENCE COMPONENT PATTERN

**Button component is THE REFERENCE for all new components.**

### Required component structure:

```typescript
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';

// 1. CVA VARIANTS - define style variants
const componentVariants = cva(
    [
        // Base styles - ALWAYS array of strings
        'base-class-1',
        'base-class-2',
    ],
    {
        defaultVariants: {
            size: 'medium',
            variant: 'primary',
        },
        variants: {
            size: {
                small: ['text-sm', 'px-2'],
                medium: ['text-base', 'px-4'],
            },
            variant: {
                primary: [
                    // Use CSS variables for colors
                    '[--comp-bg:var(--color-primary-default)]',
                    'bg-[var(--comp-bg)]',
                ],
            },
        },
    },
);

// 2. INTERFACE - extends HTML attributes
interface ComponentProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    size?: VariantProps<typeof componentVariants>['size'];
    variant?: VariantProps<typeof componentVariants>['variant'];
}

// 3. JSDOC - documentation for component
/**
 * Component description explaining purpose.
 *
 * @param children - Content description
 * @param size - Size variant: 'small' | 'medium'
 * @param variant - Visual style: 'primary' | 'secondary'
 */

// 4. FORWARD REF - for ref forwarding
export const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
    (
        {
            children,
            className,
            size = 'medium',
            variant = 'primary',
            ...props
        },
        ref,
    ) => {
        // 5. COMPUTED STATE - logic in component body
        const isActive = variant === 'primary';

        return (
            <div
                className={cn(
                    componentVariants({ size, variant }),
                    className, // External classes always last
                )}
                ref={ref}
                {...props}
            >
                {children}
            </div>
        );
    },
);

// 6. DISPLAY NAME - for debugging
Component.displayName = 'Component';
```

### 🔑 MANDATORY CHECKLIST FOR EVERY COMPONENT:

- ✅ CVA for style variants
- ✅ CSS Variables for dynamic colors (`[--var:value]`)
- ✅ ForwardRef for interactive components
- ✅ VariantProps for TypeScript safety
- ✅ Computed state outside JSX
- ✅ cn() helper for combining classes
- ✅ JSDoc documentation
- ✅ Interface extends HTML attributes
- ✅ Default values in destructuring
- ✅ Spread props (`{...props}`)
- ✅ displayName for debugging
- ✅ Typography classes (`typo-*`)
- ✅ Theme colors (not hex)

### ❌ WHAT TO AVOID:

```typescript
// ❌ NO CVA
const Button = ({ variant }: Props) => (
    <button className={variant === 'primary' ? 'bg-blue-500' : 'bg-gray-500'}>
        {children}
    </button>
);

// ❌ NO forward ref
export const Button = (props: ButtonProps) => <button {...props} />;

// ❌ Inline styles instead of CSS variables
<button style={{ backgroundColor: '#ff0000' }}>

// ❌ Weak TypeScript
interface ButtonProps {
    variant: string; // Should be union type
    size: any; // Should be specific type
}
```

---

## 📦 CRITICAL RULE #6: IMPORTS/EXPORTS

### Import patterns:

```typescript
// ✅ CORRECT - use aliases
import { Button } from '@components/molecules/Button/Button';
import { cn } from '@assets/lib/utils';
import { useUserStore } from '@stores/userStore';

// ❌ INCORRECT - relative paths
import { Button } from '../Button/Button';
import { cn } from '../../assets/lib/utils';
```

### Export patterns:

```typescript
// ✅ CORRECT - named exports
export const Button = ({ ... }: ButtonProps) => { ... };
export interface ButtonProps { ... }

// ❌ INCORRECT - default exports
export default Button;

// ❌ INCORRECT - index.ts files
// Don't create index.ts for single components
```

---

## 🎭 CRITICAL RULE #7: STATE MANAGEMENT

### State pattern:

```typescript
// ✅ CORRECT - Computed states from props
const isLoading = state === 'loading';
const hasIcon = icon;
const isDisabled = disabled || isLoading;

// ✅ CORRECT - State functions
const getFieldState = () => {
    if (disabled) return 'disabled';
    if (error) return 'error';
    if (isFocused) return 'focused';
    return 'enabled';
};
```

### Event handlers:

```typescript
// ✅ CORRECT
const handleSubmit = useCallback(
    (event: React.FormEvent) => {
        event.preventDefault();
        onSubmit(formData);
    },
    [formData, onSubmit],
);
```

---

## 🎨 CRITICAL RULE #8: ICONS

**ALL icons go to `src/assets/icons/`:**

```typescript
// assets/icons/AddIcon.tsx
export interface AddIconProps {
    className?: string;
    size?: number;
}

/**
 * Add icon - plus sign
 */
export const AddIcon = ({ className, size = 24 }: AddIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 5.5V18.5M18.5 12H5.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);
```

---

## 📝 CRITICAL RULE #9: COMMENTS & DOCUMENTATION

### JSDoc - ALWAYS for components:

```typescript
/**
 * Component description explaining its purpose and main functionality
 *
 * @param children - Content to be displayed inside the component
 * @param variant - Visual style variant of the component
 * @param size - Size variant controlling component dimensions
 * @param disabled - When true, disables component interaction
 */
export const Button = ({ ... }: ButtonProps) => {
```

### Comments - ONLY for complex logic:

```typescript
// ❌ BAD - unnecessary
const userName = user.name; // Get user name

// ✅ GOOD - explaining complex logic
// Calculate optimal grid layout based on container width and item constraints
const calculateGridLayout = (containerWidth: number) => {
    // Implementation...
};
```

---

## 🎯 TypeScript Patterns

### Interface naming:

```typescript
// ✅ CORRECT
interface ButtonProps {}
interface UserData {}

// ❌ INCORRECT - unnecessary I prefix
interface IButtonProps {}
```

### Type definitions:

```typescript
// ✅ CORRECT
type ButtonVariant = 'primary' | 'secondary' | 'destructive';
type ButtonSize = 'small' | 'medium' | 'large';
```

---

## 🚀 Performance Patterns

### Memoization:

```typescript
// React.memo for components
export const ExpensiveComponent = React.memo<Props>(({ data }) => {
    return <div>{/* rendering */}</div>;
});

// useMemo for calculations
const processedData = useMemo(() => {
    return expensiveCalculation(rawData);
}, [rawData]);

// useCallback for functions
const handleClick = useCallback(() => {
    onItemClick(item.id);
}, [onItemClick, item.id]);
```

---

## 📱 Responsive Design

### Breakpoints (TailwindCSS):

- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+

### Mobile-first:

```typescript
<div className="hidden sm:block">
    {/* Decorative elements */}
</div>
```

---

## ⚡ QUICK CHECKLIST BEFORE GENERATING CODE

Before generating ANY component, verify:

1. **Language**: All documentation in ENGLISH
2. **Structure**: No `index.ts`, no `README.md`, direct exports
3. **Typography**: Used `typo-*` classes first
4. **Colors**: Used theme colors (not hex)
5. **CVA**: Used for variants
6. **CSS Variables**: For dynamic colors
7. **ForwardRef**: For interactive components
8. **JSDoc**: Added component documentation
9. **TypeScript**: Proper types, no `any`
10. **Imports**: Used aliases (@components, @assets)
11. **displayName**: Added for debugging
12. **No React.FC**: Used simple function syntax

---

## 📚 REFERENCE FILES

- **Button reference**: [src/components/molecules/Button/Button.tsx](src/components/molecules/Button/Button.tsx)
- **Typography**: [src/index.css](src/index.css) (@layer components)
- **Colors**: [src/index.css](src/index.css) (CSS variables)

---

_This file defines Project Rules for Claude Code. Always follow these patterns for code generation._
