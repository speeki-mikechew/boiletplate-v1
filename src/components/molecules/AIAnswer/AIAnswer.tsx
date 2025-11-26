import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { AIStarsIcon } from '@assets/icons/AIStarsIcon';
import { CopyIcon } from '@assets/icons/CopyIcon';
import { RefreshIcon } from '@assets/icons/RefreshIcon';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const aiAnswerVariants = cva(
    ['flex', 'gap-6.5', 'max-w-full', 'w-full', 'flex-row'],
    {
        defaultVariants: {
            variant: 'answered',
        },
        variants: {
            variant: {
                answered: ['items-start'],
                thinking: ['items-center'],
            },
        },
    },
);

const contentVariants = cva(['flex', 'flex-col', 'flex-1'], {
    defaultVariants: {
        variant: 'answered',
    },
    variants: {
        variant: {
            answered: ['gap-4'],
            thinking: ['gap-0'],
        },
    },
});

const textVariants = cva(['typo-p_16_24', 'leading-[1.5]'], {
    defaultVariants: {
        variant: 'answered',
    },
    variants: {
        variant: {
            answered: ['text-[var(--color-text-primary)]'],
            thinking: ['text-[var(--color-text-assistive)]'],
        },
    },
});

const actionsVariants = cva(['flex', 'items-center', 'gap-4'], {
    defaultVariants: {
        variant: 'answered',
    },
    variants: {
        variant: {
            answered: [],
            thinking: ['hidden'],
        },
    },
});

const sourceVariants = cva(
    ['text-[var(--color-text-assistive)]', 'typo-p_12_20'],
    {
        defaultVariants: {
            variant: 'answered',
        },
        variants: {
            variant: {
                answered: ['block'],
                thinking: ['hidden'],
            },
        },
    },
);

const thinkingContainerVariants = cva(
    ['flex', 'items-center', 'gap-[26px]', 'h-6'],
    {
        defaultVariants: {
            variant: 'answered',
        },
        variants: {
            variant: {
                answered: ['hidden'],
                thinking: [],
            },
        },
    },
);

const aiIconVariants = cva(['text-[var(--color-ai-stars)]', 'flex-shrink-0'], {
    defaultVariants: {
        variant: 'answered',
    },
    variants: {
        variant: {
            answered: [],
            thinking: ['animate-pulse', 'duration-1000'],
        },
    },
});

const actionButtonVariants = cva([
    'cursor-pointer',
    'rounded-md',
    'text-[var(--color-text-primary)]',
]);

interface AiAnswerProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    onCopy?: () => void;
    onRefresh?: () => void;
    sourceText?: string;
    variant?: VariantProps<typeof aiAnswerVariants>['variant'];
}

/**
 * AI Answer component for displaying AI responses with action buttons.
 *
 * @param children - Answer content (text or React nodes)
 * @param onCopy - Callback for copy action
 * @param onRefresh - Callback for refresh action
 * @param sourceText - Source information to display below the answer
 * @param variant - Display variant: 'answered' | 'thinking'
 */
export const AIAnswer = React.forwardRef<HTMLDivElement, AiAnswerProps>(
    (
        {
            children,
            className,
            onCopy,
            onRefresh,
            sourceText,
            variant = 'answered',
            ...props
        },
        ref,
    ) => {
        if (variant === 'thinking') {
            return (
                <div
                    className={cn(aiAnswerVariants({ variant }), className)}
                    ref={ref}
                    {...props}
                >
                    <div className={thinkingContainerVariants({ variant })}>
                        <AIStarsIcon
                            className={aiIconVariants({ variant })}
                            size={24}
                        />
                        <span className={textVariants({ variant })}>
                            Thinking...
                        </span>
                    </div>
                </div>
            );
        }

        return (
            <div
                className={cn(aiAnswerVariants({ variant }), className)}
                ref={ref}
                {...props}
            >
                <AIStarsIcon
                    className={aiIconVariants({ variant })}
                    size={24}
                />

                <div className={contentVariants({ variant })}>
                    <div className={textVariants({ variant })}>
                        <ReactMarkdown
                            components={{
                                em: ({ ...props }) => (
                                    <em className="italic" {...props} />
                                ),
                                ol: ({ ...props }) => (
                                    <ol
                                        className="list-inside list-decimal space-y-1"
                                        {...props}
                                    />
                                ),
                                strong: ({ ...props }) => (
                                    <strong className="font-bold" {...props} />
                                ),
                                ul: ({ ...props }) => (
                                    <ul
                                        className="ml-6 list-outside list-disc space-y-1 [&_ul]:mt-1 [&_ul]:-ml-1 [&_ul]:list-none [&_ul>li]:before:content-['-_']"
                                        {...props}
                                    />
                                ),
                            }}
                            remarkPlugins={[remarkGfm]}
                        >
                            {children as string}
                        </ReactMarkdown>
                    </div>

                    <div className={actionsVariants({ variant })}>
                        <button
                            className={actionButtonVariants()}
                            onClick={onCopy}
                        >
                            <CopyIcon size={24} />
                        </button>

                        <button
                            className={actionButtonVariants()}
                            onClick={onRefresh}
                        >
                            <RefreshIcon size={24} />
                        </button>

                        {sourceText && (
                            <div className={sourceVariants({ variant })}>
                                Source: {sourceText}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    },
);

AIAnswer.displayName = 'AIAnswer';
