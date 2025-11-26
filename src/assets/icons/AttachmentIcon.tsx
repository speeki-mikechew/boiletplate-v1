export interface AttachmentIconProps {
    className?: string;
    size?: number;
}

/**
 * Attachment icon - paperclip for file attachment
 */
export const AttachmentIcon = ({
    className,
    size = 24,
}: AttachmentIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M6.29289 16.2929C4.73214 14.7322 4.73214 12.2678 6.29289 10.7071L13.2929 3.70711C14.4645 2.53553 16.364 2.53553 17.5355 3.70711C18.7071 4.87868 18.7071 6.77817 17.5355 7.94975L10.5355 14.9497C9.94975 15.5355 9.05025 15.5355 8.46447 14.9497C7.87868 14.364 7.87868 13.4645 8.46447 12.8787L14.5355 6.80762"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);
