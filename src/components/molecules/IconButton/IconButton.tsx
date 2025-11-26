import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { Loader } from '@components/molecules/Loader/Loader';

const iconButtonVariants = cva(
    [
        'cursor-pointer',
        'disabled:cursor-not-allowed',
        'disabled:pointer-events-none',
        'focus-visible:outline-none',
        'focus-visible:ring-[var(--color-tertiary-default)]',
        'focus-visible:ring-2',
        'focus-visible:ring-offset-2',
        'h-[44px]',
        'hover:duration-200',
        'hover:transition-all',
        'inline-flex',
        'items-center',
        'justify-center',
        'p-[10px]',
        'relative',
        'rounded-[30px]',
        'w-[44px]',
    ],
    {
        defaultVariants: {
            state: 'default',
            variant: 'filled',
        },
        variants: {
            state: {
                default: [
                    '[--icon-btn-filled-bg:var(--color-text-primary)]',
                    '[--icon-btn-filled-icon:var(--color-neutral-white)]',
                    '[--icon-btn-outlined-bg:var(--color-neutral-white)]',
                    '[--icon-btn-outlined-icon:var(--color-text-primary)]',
                    '[--icon-btn-outlined-border:var(--color-neutral-dividers)]',
                    'hover:[--icon-btn-filled-bg:var(--color-text-secondary)]',
                    'hover:[--icon-btn-outlined-bg:var(--color-neutral-light-grey)]',
                    'hover:[--icon-btn-outlined-border:var(--color-neutral-dark-grey)]',
                ],
                destructive: [
                    '[--icon-btn-filled-bg:var(--color-semantic-error)]',
                    '[--icon-btn-filled-icon:var(--color-neutral-white)]',
                    '[--icon-btn-outlined-bg:var(--color-semantic-error)]',
                    '[--icon-btn-outlined-icon:var(--color-neutral-white)]',
                    '[--icon-btn-outlined-border:var(--color-semantic-error)]',
                    'hover:[--icon-btn-filled-bg:var(--color-semantic-error-hover)]',
                    'hover:[--icon-btn-outlined-bg:var(--color-semantic-error-hover)]',
                    'hover:[--icon-btn-outlined-border:var(--color-semantic-error-hover)]',
                ],
                loading: [],
            },
            variant: {
                filled: [
                    'bg-[var(--icon-btn-filled-bg)]',
                    'text-[var(--icon-btn-filled-icon)]',
                    'disabled:[--icon-btn-filled-bg:var(--color-neutral-dark-grey)]',
                    'disabled:[--icon-btn-filled-icon:var(--color-neutral-white)]',
                ],
                outlined: [
                    'bg-[var(--icon-btn-outlined-bg)]',
                    'text-[var(--icon-btn-outlined-icon)]',
                    'border',
                    'border-[var(--icon-btn-outlined-border)]',
                    'disabled:[--icon-btn-outlined-bg:var(--color-neutral-white)]',
                    'disabled:[--icon-btn-outlined-icon:var(--color-neutral-dark-grey)]',
                    'disabled:[--icon-btn-outlined-border:var(--color-neutral-dividers)]',
                ],
            },
        },
    },
);

export interface IconButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: React.ReactNode;
    state: VariantProps<typeof iconButtonVariants>['state'];
    variant?: VariantProps<typeof iconButtonVariants>['variant'];
}

/**
 * Icon-only button component with filled and outlined variants.
 * Displays only an icon or a loader - no text content.
 *
 * @param icon - Icon element to display
 * @param state - Button state: 'default' | 'loading' | 'destructive'
 * @param variant - Visual style: 'filled' | 'outlined'
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
    (
        { className, disabled, icon, state, variant = 'filled', ...props },
        ref,
    ) => {
        const isLoading = state === 'loading';

        return (
            <button
                className={cn(
                    iconButtonVariants({
                        state,
                        variant,
                    }),
                    isLoading && 'bg-[var(--color-neutral-dark-grey)]',
                    className,
                )}
                disabled={disabled || isLoading}
                ref={ref}
                {...props}
            >
                {isLoading ? <Loader color="primary" size={24} /> : icon}
            </button>
        );
    },
);

IconButton.displayName = 'IconButton';
