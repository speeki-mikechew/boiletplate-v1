import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { Loader } from '@components/molecules/Loader/Loader';

const buttonVariants = cva(
    [
        'border-transparent',
        'border',
        'cursor-pointer',
        'disabled:cursor-not-allowed',
        'disabled:pointer-events-none',
        'focus-visible:outline-none',
        'focus-visible:ring-[var(--color-tertiary-default)]',
        'focus-visible:ring-2',
        'focus-visible:ring-offset-2',
        'gap-2',
        'hover:duration-200',
        'hover:transition-all',
        'inline-flex',
        'items-center',
        'justify-center',
        'min-w-[120px]',
        'px-6',
        'relative',
        'rounded-[30px]',
    ],
    {
        defaultVariants: {
            size: 'big',
            state: 'default',
            variant: 'primary',
        },
        variants: {
            icon: {
                left: ['-ml-1', 'flex-row'],
                none: '',
                right: ['-mr-1', 'flex-row-reverse'],
            },
            size: {
                big: ['py-3', 'typo-p_16_24', 'font-semibold', 'h-[47px]'],
                small: ['py-2', 'typo-p_14_20', 'font-semibold', 'h-[35px]'],
            },
            state: {
                default: [
                    '[--btn-primary-bg:var(--color-text-primary)]',
                    '[--btn-primary-text:var(--color-neutral-white)]',
                    '[--btn-secondary-bg:var(--color-neutral-white)]',
                    '[--btn-secondary-text:var(--color-text-primary)]',
                    '[--btn-secondary-border:var(--color-neutral-dividers)]',
                    'hover:[--btn-primary-bg:var(--color-text-secondary)]',
                    'hover:[--btn-secondary-bg:var(--color-neutral-light-grey)]',
                    'hover:[--btn-secondary-border:var(--color-neutral-dark-grey)]',
                ],
                destructive: [
                    '[--btn-primary-bg:var(--color-semantic-error)]',
                    '[--btn-primary-text:var(--color-neutral-white)]',
                    '[--btn-secondary-bg:var(--color-neutral-white)]',
                    '[--btn-secondary-text:var(--color-semantic-error)]',
                    '[--btn-secondary-border:var(--color-semantic-error)]',
                    'hover:[--btn-primary-bg:var(--color-semantic-error-hover)]',
                    'hover:[--btn-secondary-border:var(--color-semantic-error-hover)]',
                    'hover:[--btn-secondary-text:var(--color-semantic-error-hover)]',
                ],
                loading: [
                    '[--btn-primary-bg:var(--color-neutral-dark-grey)]',
                    '[--btn-primary-text:var(--color-neutral-white)]',
                    '[--btn-secondary-bg:var(--color-neutral-white)]',
                    '[--btn-secondary-text:var(--color-text-assistive)]',
                    '[--btn-secondary-border:var(--color-neutral-dividers)]',
                    'cursor-wait',
                ],
            },
            variant: {
                primary: [
                    'bg-[var(--btn-primary-bg)]',
                    'text-[var(--btn-primary-text)]',
                    'disabled:[--btn-primary-bg:var(--color-neutral-dark-grey)]',
                    'disabled:[--btn-primary-text:var(--color-neutral-white)]',
                ],
                secondary: [
                    'bg-[var(--btn-secondary-bg)]',
                    'text-[var(--btn-secondary-text)]',
                    'border-[var(--btn-secondary-border)]',
                    'disabled:[--btn-secondary-bg:var(--color-neutral-white)]',
                    'disabled:[--btn-secondary-text:var(--color-neutral-dark-grey)]',
                    'disabled:[--btn-secondary-border:var(--color-neutral-dividers)]',
                ],
            },
        },
    },
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right' | 'none';
    size?: VariantProps<typeof buttonVariants>['size'];
    state: VariantProps<typeof buttonVariants>['state'];
    variant?: VariantProps<typeof buttonVariants>['variant'];
}

/**
 * Versatile button component with multiple variants and states.
 *
 * @param children - Text content displayed inside the button
 * @param icon - Icon element to display
 * @param iconPosition - Icon position: 'left' | 'right' | 'none'
 * @param size - Button size: 'big' | 'small'
 * @param state - Button state: 'default' | 'loading' | 'destructive'
 * @param variant - Visual style: 'primary' | 'secondary'
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            className,
            disabled,
            icon,
            iconPosition = 'none',
            size = 'big',
            state,
            variant = 'primary',
            ...props
        },
        ref,
    ) => {
        const isLoading = state === 'loading';
        const hasIcon = icon;

        return (
            <button
                className={cn(
                    buttonVariants({
                        icon: hasIcon ? iconPosition : 'none',
                        size,
                        state,
                        variant,
                    }),
                    className,
                )}
                disabled={disabled || isLoading}
                ref={ref}
                {...props}
            >
                {(hasIcon || isLoading) && (
                    <div
                        className={cn(
                            isLoading &&
                                'absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 transform',
                        )}
                    >
                        {isLoading ? (
                            <Loader
                                color={
                                    variant === 'primary'
                                        ? 'primary'
                                        : 'secondary'
                                }
                                size={size === 'big' ? 24 : 20}
                            />
                        ) : (
                            icon
                        )}
                    </div>
                )}
                <div
                    className={cn(
                        isLoading && 'opacity-0',
                        isLoading && hasIcon && 'px-[16px]',
                    )}
                >
                    {children}
                </div>
            </button>
        );
    },
);

Button.displayName = 'Button';
