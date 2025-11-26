import React, { InputHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';

const textFieldVariants = cva(
    [
        'flex-col',
        'flex',
        'relative',
        'w-full',
        '[--field-bg:var(--color-neutral-white)]',
        '[--field-text:var(--color-text-primary)]',
        '[--field-placeholder:var(--color-text-assistive)]',
        '[--label-text:var(--color-text-primary)]',
        '[--field-border:var(--color-neutral-dividers)]',
    ],
    {
        defaultVariants: {
            state: 'default',
        },
        variants: {
            state: {
                default: [],
                error: ['[--field-border:var(--color-semantic-error)]'],
            },
        },
    },
);

const inputFieldVariants = cva(
    [
        'bg-[var(--field-bg)]',
        'border-[var(--field-border)]',
        'border',
        'duration-200',
        'flex',
        'focus-within:border-[var(--color-text-primary)]',
        'focus-within:hover:border-[var(--color-text-primary)]',
        'gap-2.5',
        'has-[:disabled]:bg-[var(--color-neutral-light-grey)]',
        'has-[:disabled]:border-[var(--color-neutral-dark-grey)]',
        'has-[:disabled]:cursor-not-allowed',
        'has-[:disabled]:focus-within:border-[var(--color-neutral-dark-grey)]',
        'has-[:disabled]:hover:border-[var(--color-neutral-dark-grey)]',
        'hover:border-[var(--color-neutral-dark-grey)]',
        'items-center',
        'px-4',
        'py-3',
        'rounded-lg',
        'transition-colors',
    ],
    {
        defaultVariants: {
            state: 'default',
        },
        variants: {
            state: {
                default: [],
                error: [
                    'focus-within:border-[var(--color-semantic-error)]',
                    'focus-within:hover:border-[var(--color-semantic-error)]',
                    'has-[:disabled]:focus-within:border-[var(--color-neutral-dark-grey)]',
                ],
            },
        },
    },
);

const inputVariants = cva([
    'bg-transparent',
    'border-none',
    'disabled:cursor-not-allowed',
    'disabled:placeholder:text-[var(--color-text-assistive)]',
    'disabled:text-[var(--color-neutral-dark-grey)]',
    'flex-1',
    'outline-none',
    'placeholder:text-[var(--field-placeholder)]',
    'text-[var(--field-text)]',
    'typo-p_16_24',
]);

const labelVariants = cva([
    'font-normal',
    'text-[var(--label-text)]',
    'typo-p_14_20',
]);

const errorMessageVariants = cva([
    'font-normal',
    'mt-1',
    'text-[var(--color-semantic-error)]',
    'typo-p_14_20',
]);

const counterVariants = cva([
    'font-normal',
    'text-[var(--color-text-assistive)]',
    'typo-p_12_20',
]);

export interface TextFieldProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
    errorMessage?: string;
    label?: string;
    maxLength?: number;
    showCounter?: boolean;
    state: VariantProps<typeof textFieldVariants>['state'];
    type?: 'text' | 'email' | 'password' | 'search';
}

/**
 * TextField component with multiple states and variants.
 * Supports labels, error messages, character counters, and various visual states.
 *
 * @param errorMessage - Error message displayed below the input
 * @param label - Optional label text displayed above the input
 * @param maxLength - Maximum character limit for the input
 * @param showCounter - Whether to show character counter
 * @param state - Input state: 'default' | 'error'
 * @param type - Input type: 'text' | 'email' | 'password' | 'search'
 */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
    (
        {
            className,
            errorMessage,
            label,
            maxLength,
            showCounter = false,
            state = 'default',
            type = 'text',
            value,
            ...props
        },
        ref,
    ) => {
        const hasLabel = Boolean(label);
        const hasError = state === 'error';
        const characterCount =
            typeof value === 'string' && maxLength
                ? maxLength - value.length
                : 0;

        return (
            <div
                className={cn(
                    textFieldVariants({
                        state,
                    }),
                    className,
                )}
            >
                <div className="mb-2 flex items-center justify-between">
                    <div className="flex-1">
                        {hasLabel && (
                            <label
                                className={cn(
                                    labelVariants(),
                                    props.disabled &&
                                        'text-[var(--color-text-assistive)]',
                                )}
                            >
                                {label}
                            </label>
                        )}
                    </div>
                    <div className="flex-shrink-0">
                        {showCounter && maxLength && (
                            <span className={cn(counterVariants())}>
                                {characterCount} characters remaining
                            </span>
                        )}
                    </div>
                </div>

                <div className={cn(inputFieldVariants({ state }))}>
                    <input
                        {...props}
                        className={cn(inputVariants())}
                        maxLength={maxLength}
                        ref={ref}
                        type={type}
                        value={value}
                    />
                </div>

                {hasError && errorMessage && (
                    <span className={cn(errorMessageVariants())}>
                        {errorMessage}
                    </span>
                )}
            </div>
        );
    },
);

TextField.displayName = 'TextField';
