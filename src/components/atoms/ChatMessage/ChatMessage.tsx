import React from 'react';
import { cn } from '@assets/lib/utils';

interface ChatMessageProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

/**
 * Chat message bubble component for displaying user messages.
 *
 * @param children - Message content to display
 */
export const ChatMessage = React.forwardRef<HTMLDivElement, ChatMessageProps>(
    ({ children, className, ...props }, ref) => {
        return (
            <div
                className={cn(
                    'bg-[var(--color-tertiary-background)]',
                    'max-w-[660px]',
                    'ml-auto',
                    'px-6',
                    'py-4',
                    'rounded-[24px_0px_24px_24px]',
                    'text-[var(--color-text-primary)]',
                    'typo-p_16_24',
                    'w-fit',
                    className,
                )}
                ref={ref}
                {...props}
            >
                {children}
            </div>
        );
    },
);

ChatMessage.displayName = 'ChatMessage';
