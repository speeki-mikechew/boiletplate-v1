import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { Loader } from '@components/molecules/Loader/Loader';

const textButtonVariants = cva(
    [
        'bg-transparent',
        'border-none',
        'cursor-pointer',
        'disabled:cursor-not-allowed',
        'disabled:pointer-events-none',
        'focus-visible:outline-none',
        'focus-visible:ring-[var(--color-tertiary-default)]',
        'focus-visible:ring-2',
        'focus-visible:ring-offset-2',
        'font-semibold',
        'gap-2',
        'hover:duration-200',
        'hover:transition-all',
        'inline-flex',
        'items-center',
        'justify-center',
        'relative',
        'rounded-[30px]',
        'typo-p_16_24',
    ],
    {
        defaultVariants: {
            iconPosition: 'none',
            state: 'default',
        },
        variants: {
            iconPosition: {
                left: ['-ml-1', 'flex-row'],
                none: '',
                right: ['-mr-1', 'flex-row-reverse'],
            },
            state: {
                default: [
                    '[--text-btn-color:var(--color-tertiary-default)]',
                    'text-[var(--text-btn-color)]',
                    'hover:[--text-btn-color:var(--color-tertiary-hover)]',
                    'disabled:[--text-btn-color:var(--color-tertiary-disabled)]',
                ],
                destructive: [
                    '[--text-btn-color:var(--color-semantic-error)]',
                    'text-[var(--text-btn-color)]',
                    'hover:[--text-btn-color:var(--color-semantic-error-hover)]',
                    'disabled:[--text-btn-color:var(--color-tertiary-disabled)]',
                ],
                loading: [
                    '[--text-btn-color:var(--color-text-assistive)]',
                    'text-[var(--text-btn-color)]',
                    'cursor-wait',
                ],
            },
        },
    },
);

interface TextButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right' | 'none';
    state: VariantProps<typeof textButtonVariants>['state'];
}

/**
 * Text button component with optional icons and multiple states.
 * Similar to Button but with transparent background and text-only styling.
 *
 * @param children - Text content displayed inside the button
 * @param icon - Icon element to display
 * @param iconPosition - Icon position: 'left' | 'right' | 'none'
 * @param state - Button state: 'default' | 'loading' | 'destructive'
 */
export const TextButton = React.forwardRef<HTMLButtonElement, TextButtonProps>(
    (
        {
            children,
            className,
            disabled,
            icon,
            iconPosition = 'none',
            state,
            ...props
        },
        ref,
    ) => {
        const isLoading = state === 'loading';
        const hasIcon = icon;

        return (
            <button
                className={cn(
                    textButtonVariants({
                        iconPosition: hasIcon ? iconPosition : 'none',
                        state,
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
                            <Loader color="secondary" size={20} />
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

TextButton.displayName = 'TextButton';
