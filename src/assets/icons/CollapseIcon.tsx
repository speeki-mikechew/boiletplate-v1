export interface CollapseIconProps {
    className?: string;
    size?: number;
}

/**
 * Collapse icon - chevron pointing left
 */
export const CollapseIcon = ({ className, size = 24 }: CollapseIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);
