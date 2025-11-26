import React, {
    ChangeEvent,
    KeyboardEvent,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@assets/lib/utils';
import { AttachmentOutlinedIcon } from '@assets/icons/AttachmentOutlinedIcon';
import { SendArrowIcon } from '@assets/icons/SendArrowIcon';
import { IconButton } from '@components/molecules/IconButton/IconButton';
import { Attachment } from '@components/molecules/Attachment/Attachment';
import { notify } from '@speeki/global-ui-components';
import { ERROR_MESSAGES } from '@shared/notifyMessages';

const chatInputVariants = cva([
    'flex',
    'flex-col',
    'gap-2',
    'w-[944px]',
    '[--input-border:var(--color-neutral-dark-grey)]',
    '[--input-bg:var(--color-neutral-white)]',
    '[--input-text:var(--color-text-primary)]',
    '[--input-placeholder:var(--color-text-assistive)]',
]);

const fieldVariants = cva(
    [
        'border',
        'border-[var(--input-border)]',
        'bg-[var(--input-bg)]',
        'flex',
        'flex-col',
        'max-h-[254px]',
        'overflow-hidden',
        'transition-all',
        'duration-200',
    ],
    {
        defaultVariants: {
            isMultiLine: false,
        },
        variants: {
            isMultiLine: {
                false: ['rounded-[64px]', 'py-3'],
                true: ['rounded-[24px]', 'py-4', 'pl-5.5', 'pr-4', 'relative'],
            },
        },
    },
);

const scrollableContentVariants = cva(
    [
        '[&::-webkit-scrollbar]:w-[6px]',
        '[&::-webkit-scrollbar-track]:bg-transparent',
        '[&::-webkit-scrollbar-thumb]:bg-[var(--color-neutral-scroll-indicator)]',
        '[&::-webkit-scrollbar-thumb]:rounded-[16px]',
        'flex',
        'flex-col',
        'overflow-y-auto',
    ],
    {
        defaultVariants: {
            isMultiLine: false,
            isSigleLineWithMultilineStyles: false,
        },
        variants: {
            isMultiLine: {
                false: ['pr-0', 'gap-0'],
                true: ['pr-6.5', 'gap-3'],
            },
            isSigleLineWithMultilineStyles: {
                false: [],
                true: ['pr-0'],
            },
        },
    },
);

const attachmentsContainerVariants = cva([
    'flex',
    'flex-wrap',
    'gap-3',
    'w-full',
    'flex-shrink-0',
]);

const contentWrapperVariants = cva(
    [
        'w-full',
        'transition-all',
        'duration-200',
        'items-center',
        'flex-shrink-0',
    ],
    {
        defaultVariants: {
            isMultiLine: false,
            isSigleLineWithMultilineStyles: false,
        },
        variants: {
            isMultiLine: {
                false: [
                    'grid',
                    'grid-cols-[auto_1fr_auto]',
                    'gap-4',
                    'grid-rows-[auto]',
                    'pl-5.5',
                    'pr-4',
                ],
                true: [],
            },
            isSigleLineWithMultilineStyles: {
                false: [],
                true: ['flex', 'flex-row', 'justify-between', 'px-0'],
            },
        },
    },
);

const bottomBarVariants = cva([
    'flex',
    'flex-row',
    'justify-between',
    'gap-3',
    'absolute',
    'bottom-0',
    'left-0',
    'right-0',
    'bg-[var(--input-bg)]',
    'px-4',
    'pb-4',
    'items-center',
]);

const inputWrapperVariants = cva(['w-full', 'inline-flex'], {
    defaultVariants: {
        isMultiLine: false,
    },
    variants: {
        isMultiLine: {
            false: ['col-start-2', 'col-end-3', 'row-start-1'],
            true: ['mb-15', 'flex-shrink-0'],
        },
    },
});

const inputVariants = cva([
    'bg-transparent',
    'border-none',
    'outline-none',
    'placeholder:text-[var(--input-placeholder)]',
    'text-[var(--input-text)]',
    'typo-p_16_24',
    'resize-none',
    'min-h-[24px]',
    'max-h-full',
    'overflow-hidden',
    'w-full',
    'flex-shrink-0',
]);

const attachmentButtonVariants = cva(
    [
        'flex-shrink-0',
        'cursor-pointer',
        'transition-opacity',
        'hover:opacity-70',
        //TODO: remove hidden in next phase when user can add files
        'hidden',
    ],
    {
        defaultVariants: {
            isMultiLine: false,
        },
        variants: {
            isMultiLine: {
                false: ['col-start-1', 'row-start-1'],
                true: [],
            },
        },
    },
);

const submitButtonVariants = cva(['flex-shrink-0'], {
    defaultVariants: {
        isMultiLine: false,
    },
    variants: {
        isMultiLine: {
            false: ['col-start-3', 'row-start-1'],
            true: [],
        },
    },
});

const privacyTextVariants = cva([
    'text-[var(--color-text-assistive)]',
    'text-center',
    'typo-p_10_16',
    'w-full',
]);

export interface FileElement {
    name: string;
    size?: number | null;
    url: string;
    uuid: string;
}

const MAX_FILE_SIZE_MB = 50;
const MAX_FILES_SIZE_MB = 250;
const CONVERT_TO_MB = 1024 * 1024;

export interface AIChatInputProps
    extends Omit<
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        'value' | 'onChange' | 'onSubmit'
    > {
    onSubmit: ({
        attachedFiles,
        inputValue,
    }: {
        inputValue: string;
        attachedFiles: FileElement[];
    }) => void;
}

/**
 * AI Chat input component with dynamic layout and file attachment support.
 * When text fits in one line, the textarea stays inline with buttons.
 * When text exceeds one line, the textarea moves above the button bar.
 * Max height is 254px with scrollable content when exceeded.
 * Fixed width of 944px.
 *
 * @param onSubmit - Callback when send button is clicked
 */
const AIChatInputComponent = React.forwardRef<
    HTMLTextAreaElement,
    AIChatInputProps
>(
    (
        {
            className,
            disabled = false,
            onSubmit,
            placeholder = 'Ask anything...',
            ...props
        },
        ref,
    ) => {
        const textareaRef = useRef<HTMLTextAreaElement | null>(null);
        const scrollableRef = useRef<HTMLDivElement | null>(null);
        const uploadRef = useRef<HTMLInputElement>(null);

        const [isMultiLine, setIsMultiLine] = useState(false);
        const [inputValue, setInputValue] = useState('');
        const [uploadedFiles, setUploadedFiles] = useState<FileElement[]>([]);

        const hasAttachments = uploadedFiles.length > 0;
        const shouldUseMultilineStyle = isMultiLine || hasAttachments;
        const isSigleLineWithMultilineStyles = !isMultiLine && hasAttachments;

        const hasValue = useMemo(
            () => inputValue.trim().length > 0,
            [inputValue],
        );
        const canSubmit = useMemo(
            () => hasValue && !disabled,
            [hasValue, disabled],
        );

        const onClear = (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.value) e.target.value = '';
            setUploadedFiles([]);
        };

        const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) {
                const filesArray = Array.from(e.target.files ?? []);
                const result: FileElement[] = [];
                const allFilesSizeInMb =
                    filesArray
                        ?.map((file) => file.size)
                        .reduce(
                            (accumulator, fileSize) => accumulator + fileSize,
                            0,
                        ) / CONVERT_TO_MB;

                if (allFilesSizeInMb > MAX_FILES_SIZE_MB) {
                    notify(
                        ERROR_MESSAGES.MAX_ALL_FILES_SIZES_UPLOAD(
                            MAX_FILES_SIZE_MB,
                        ),
                    ).ERROR();
                    onClear(e);
                    return false;
                }

                filesArray.forEach((file) => {
                    const fileSizeInMb = file.size / CONVERT_TO_MB;

                    if (fileSizeInMb > MAX_FILE_SIZE_MB) {
                        notify(
                            ERROR_MESSAGES.MAX_FILE_UPLOAD_SIZE(
                                MAX_FILE_SIZE_MB,
                                file.name,
                            ),
                        ).ERROR();
                        return false;
                    }
                    result.push({
                        uuid: `${file.name}-${file.lastModified}`,
                        name: file.name,
                        size: file.size,
                        url: '',
                    });
                });

                setUploadedFiles(result);
            }
        };

        const checkIfMultiLine = useCallback(() => {
            if (textareaRef.current) {
                const lineHeight = 24;
                const currentHeight = textareaRef.current.scrollHeight;
                const shouldBeMultiLine = currentHeight > lineHeight;

                // Once multiline, always stay multiline (until reset on submit)
                setIsMultiLine((prev) => prev || shouldBeMultiLine);

                return shouldBeMultiLine;
            }

            return false;
        }, []);

        const handleSubmit = useCallback(() => {
            if (canSubmit) {
                onSubmit({
                    attachedFiles: uploadedFiles,
                    inputValue,
                });

                if (textareaRef.current) {
                    textareaRef.current.style.height = 'auto';
                }
                setIsMultiLine(false);
                setInputValue('');
                setUploadedFiles([]);
            }
        }, [canSubmit, onSubmit, inputValue, uploadedFiles]);

        const handleKeyDown = useCallback(
            (event: KeyboardEvent<HTMLTextAreaElement>) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    handleSubmit();
                }
            },
            [handleSubmit],
        );

        const handleRemoveFile = (fileUuid: string) => {
            setUploadedFiles(
                uploadedFiles.filter((file) => file.uuid !== fileUuid),
            );
        };

        const setRefs = useCallback(
            (node: HTMLTextAreaElement | null) => {
                textareaRef.current = node;
                if (typeof ref === 'function') {
                    ref(node);
                } else if (ref) {
                    ref.current = node;
                }
            },
            [ref],
        );

        useEffect(() => {
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
                const newHeight = textareaRef.current.scrollHeight;
                textareaRef.current.style.height = `${newHeight}px`;

                const shouldBeMultiLine = checkIfMultiLine();

                if (shouldBeMultiLine && scrollableRef.current) {
                    scrollableRef.current.scrollTop =
                        scrollableRef.current.scrollHeight;
                }
            }
        }, [inputValue, isMultiLine, checkIfMultiLine]);

        return (
            <div className={cn(chatInputVariants(), className)}>
                <div
                    className={cn(
                        fieldVariants({ isMultiLine: shouldUseMultilineStyle }),
                    )}
                >
                    <div
                        className={cn(
                            scrollableContentVariants({
                                isMultiLine: shouldUseMultilineStyle,
                                isSigleLineWithMultilineStyles,
                            }),
                        )}
                        ref={scrollableRef}
                    >
                        {hasAttachments && (
                            <div className={cn(attachmentsContainerVariants())}>
                                {uploadedFiles.map((file) => (
                                    <Attachment
                                        fileName={file.name}
                                        fileSize={file.size ?? undefined}
                                        fileUrl={file.url}
                                        key={file.uuid}
                                        onDelete={() =>
                                            handleRemoveFile(file.uuid)
                                        }
                                        testId={`attachment-${file.uuid}`}
                                    />
                                ))}
                            </div>
                        )}

                        <div
                            className={cn(
                                contentWrapperVariants({
                                    isMultiLine,
                                    isSigleLineWithMultilineStyles,
                                }),
                            )}
                        >
                            {!isMultiLine && (
                                <>
                                    <button
                                        aria-label="Add attachment"
                                        className={cn(
                                            attachmentButtonVariants({
                                                isMultiLine,
                                            }),
                                        )}
                                        disabled={disabled}
                                        onClick={() =>
                                            uploadRef.current?.click()
                                        }
                                        type="button"
                                    >
                                        <AttachmentOutlinedIcon
                                            className="text-[var(--color-text-primary)]"
                                            size={24}
                                        />
                                    </button>
                                    <input
                                        hidden
                                        id={'upload'}
                                        multiple
                                        onChange={handleFileChange}
                                        ref={uploadRef}
                                        type={'file'}
                                    />
                                </>
                            )}

                            <div
                                className={cn(
                                    inputWrapperVariants({
                                        isMultiLine,
                                    }),
                                )}
                            >
                                <textarea
                                    {...props}
                                    className={cn(inputVariants())}
                                    disabled={disabled}
                                    onChange={(e) =>
                                        setInputValue(e.target.value)
                                    }
                                    onKeyDown={handleKeyDown}
                                    placeholder={placeholder}
                                    ref={setRefs}
                                    rows={1}
                                    value={inputValue}
                                />
                            </div>

                            {!isMultiLine && (
                                <div
                                    className={cn(
                                        submitButtonVariants({ isMultiLine }),
                                    )}
                                >
                                    <IconButton
                                        aria-label="Send message"
                                        disabled={!canSubmit}
                                        icon={<SendArrowIcon size={14} />}
                                        onClick={handleSubmit}
                                        state="default"
                                        type="button"
                                        variant="filled"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {isMultiLine && (
                        <div className={cn(bottomBarVariants())}>
                            <button
                                aria-label="Add attachment"
                                className={cn(
                                    attachmentButtonVariants({
                                        isMultiLine: shouldUseMultilineStyle,
                                    }),
                                )}
                                disabled={disabled}
                                onClick={() => uploadRef.current?.click()}
                                type="button"
                            >
                                <AttachmentOutlinedIcon
                                    className="text-[var(--color-text-primary)]"
                                    size={24}
                                />
                            </button>

                            <input
                                hidden
                                id={'upload'}
                                multiple
                                onChange={handleFileChange}
                                ref={uploadRef}
                                type={'file'}
                            />

                            <IconButton
                                aria-label="Send message"
                                disabled={!canSubmit}
                                icon={<SendArrowIcon size={14} />}
                                onClick={handleSubmit}
                                state="default"
                                type="button"
                                variant="filled"
                            />
                        </div>
                    )}
                </div>

                <div className={cn(privacyTextVariants())}>
                    To understand how Nicole AI Assistant handles your data,
                    check our{' '}
                    <a
                        className="text-[var(--color-tertiary-default)] transition-opacity hover:text-[var(--color-tertiary-hover)]"
                        href="https://www.speeki.com/en-US/legal-stuff/privacy-policy"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        Privacy Policy
                    </a>
                    .
                </div>
            </div>
        );
    },
);

AIChatInputComponent.displayName = 'AIChatInput';

export const AIChatInput = React.memo(AIChatInputComponent);
