import React, { useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cva } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { Button } from '@components/molecules/Button/Button';
import { CloseIcon } from '@assets/icons/CloseIcon';
import { useEventListener, useOnClickOutside } from '@speeki/react-hooks';

const overlayVariants = cva([
    'bg-[var(--color-text-secondary)]/55',
    'fixed',
    'inset-0',
    'z-99',
]);

const modalVariants = cva([
    'bg-[var(--color-neutral-white)]',
    'border-[var(--color-neutral-dividers)]',
    'border',
    'fixed',
    'left-1/2',
    'max-h-[90vh]',
    'max-w-[90vw]',
    'overflow-auto',
    'rounded-xl',
    'shadow-lg',
    'top-1/2',
    'transform',
    '-translate-x-1/2',
    '-translate-y-1/2',
    'w-full',
    'z-99',
]);

const modalContentVariants = cva(['flex', 'flex-col', 'gap-6', 'p-6', 'pb-8']);

const modalHeaderVariants = cva(['flex', 'flex-col', 'gap-2', 'pr-10']);

const modalTitleVariants = cva([
    'font-normal',
    'text-[var(--color-text-primary)]',
    'typo-h3_24_34',
]);

const modalDescriptionVariants = cva([
    'font-normal',
    'text-[var(--color-text-assistive)]',
    'typo-p_16_24',
]);

const modalActionsVariants = cva([
    'border-[var(--color-neutral-light-grey)]',
    'border-t',
    'flex',
    'gap-4',
    'justify-end',
    'p-6',
]);

const closeButtonVariants = cva(['absolute', 'right-5', 'top-5']);

export interface ModalProps {
    children?: React.ReactNode;
    className?: string;
    description: string;
    onSubmit: () => void;
    open: boolean;
    onClose: () => void;
    preventCloseEsc?: boolean;
    preventCloseOutside?: boolean;
    submitButton: {
        state?: 'default' | 'loading' | 'destructive';
        text: string;
        disabled?: boolean;
    };
    title: string;
    width?: string;
}

/**
 * Modal component with overlay, title, description, content area and action buttons.
 * Renders into a portal to ensure proper stacking context.
 *
 * @param children - Content to be displayed in the modal body
 * @param className - Additional CSS classes for the modal container
 * @param description - Optional description text displayed below the title
 * @param onClose - Callback function executed when modal needs to be closed (ESC key, outside click, or close button)
 * @param onSubmit - Callback function executed when the primary action button is clicked
 * @param open - Controls modal visibility
 * @param preventCloseEsc - When true, prevents closing the modal with the ESC key
 * @param preventCloseOutside - When true, prevents closing the modal by clicking outside of it
 * @param submitButton - Configuration for the primary action button with state and text
 * @param title - Modal title displayed in the header
 * @param width - Modal width (e.g., '400px', '50%', '648px'). Defaults to '648px'
 */
export const Modal = ({
    children,
    className,
    description,
    onClose,
    onSubmit,
    open,
    preventCloseEsc,
    preventCloseOutside,
    submitButton: { disabled, state = 'default', text },
    title,
    width = '648px',
}: ModalProps) => {
    const contentRef = useRef<HTMLDivElement>(null);

    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (!preventCloseEsc && event.key === 'Escape') {
                onClose();
            }
        },
        [onClose, preventCloseEsc],
    );

    useEventListener('keydown', handleKeyDown);

    useOnClickOutside(contentRef, () => !preventCloseOutside && onClose());

    if (!open) return null;

    const modalContent = (
        <div className={cn(overlayVariants())}>
            <div
                className={cn(modalVariants(), className)}
                ref={contentRef}
                style={{ maxWidth: width }}
            >
                <div className={cn(modalContentVariants())}>
                    <div className={cn(modalHeaderVariants())}>
                        <h2 className={cn(modalTitleVariants())}>{title}</h2>
                        <p className={cn(modalDescriptionVariants())}>
                            {description}
                        </p>
                    </div>

                    {children && <div>{children}</div>}
                </div>

                <div className={cn(modalActionsVariants())}>
                    <Button
                        onClick={onClose}
                        state="default"
                        variant="secondary"
                    >
                        Cancel
                    </Button>
                    <Button
                        disabled={disabled}
                        onClick={onSubmit}
                        state={state}
                    >
                        {text}
                    </Button>
                </div>

                <div className={cn(closeButtonVariants())}>
                    <button
                        className="cursor-pointer border-none bg-transparent p-0"
                        onClick={onClose}
                        type="button"
                    >
                        <CloseIcon size={16} />
                    </button>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.getElementById('modal')!);
};

Modal.displayName = 'Modal';
