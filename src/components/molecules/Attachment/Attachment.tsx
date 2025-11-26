import React from 'react';

import { cn } from '@assets/lib/utils';
import { Loader } from '@components/molecules/Loader/Loader';
import { FileBigIcon } from '@assets/icons/FileBigIcon';
import { CloseIcon } from '@assets/icons/CloseIcon';

export interface AttachmentProps
    extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    fileName: string;
    fileSize?: number;
    fileUrl: string;
    loading?: boolean;
    onDelete: () => void;
    /**
     * Leave it empty and generate the id in the project with @speeki/frontend-utils helper.
     */
    testId: string;
}

/**
 * Attachment component for displaying file information with optional delete functionality.
 *
 * @param fileName - Name of the file to display
 * @param fileSize - Size of the file in bytes (optional)
 * @param fileUrl - URL of the file
 * @param loading - When true, displays a loader instead of the file icon
 * @param onClick - Function to call when attachment is clicked
 * @param onDelete - Function to call when delete button is clicked (optional)
 * @param testId - Test ID for testing purposes
 */
export const Attachment = React.forwardRef<HTMLAnchorElement, AttachmentProps>(
    (
        {
            className,
            fileName,
            fileSize,
            fileUrl,
            loading = false,
            onClick,
            onDelete,
            testId,
            ...props
        },
        ref,
    ) => {
        const extensionRegex = /(?:\.([^.]+))?$/;
        const fileNameWithoutExtension = fileName.replace(extensionRegex, '');
        const fileExtension = extensionRegex.exec(fileName)?.[0];

        const fileNameNew =
            fileNameWithoutExtension.length < 18
                ? fileName
                : fileNameWithoutExtension.slice(0, 19) + '...' + fileExtension;

        return (
            <a
                className={cn(
                    'flex',
                    'items-center',
                    'gap-2',
                    'bg-[var(--color-tertiary-background)]',
                    'rounded-[24px]',
                    'pl-4',
                    'py-2',
                    'w-fit',
                    'no-underline',
                    loading && 'pointer-events-none',
                    !loading ? 'pr-2' : 'pr-4',
                    className,
                )}
                data-testid={testId}
                href={loading ? undefined : fileUrl}
                ref={ref}
                {...props}
            >
                <div className="flex items-center gap-2">
                    {loading ? (
                        <div className="flex h-6 w-6 items-center justify-center">
                            <Loader size={20} />
                        </div>
                    ) : (
                        <FileBigIcon
                            className="text-[var(--color-text-primary)]"
                            size={20}
                        />
                    )}
                    <span className="typo-p_14_20 text-[var(--color-text-primary)]">
                        {fileNameNew}
                    </span>
                </div>
                {!loading && onDelete && (
                    <button
                        aria-label={`Remove ${fileName}`}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center transition-opacity hover:opacity-70"
                        onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            onDelete();
                        }}
                        type="button"
                    >
                        <CloseIcon
                            className="text-[var(--color-text-primary)]"
                            size={16}
                        />
                    </button>
                )}
            </a>
        );
    },
);

Attachment.displayName = 'Attachment';
