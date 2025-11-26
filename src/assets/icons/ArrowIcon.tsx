export interface ArrowIconProps {
    className?: string;
    size?: number;
}

/**
 * Arrow icon - small arrow pointing up and right for submit button
 */
export const ArrowIcon = ({ className, size = 24 }: ArrowIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M6.29297 17.707L17.293 6.70697M17.293 6.70697H7.70697M17.293 6.70697V16.293"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);
