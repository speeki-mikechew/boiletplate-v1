export interface AddIconProps {
    className?: string;
    size?: number;
}

export const AddIcon = ({ className, size = 24 }: AddIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M20 11.3333H12.6667V4H11.3333V11.3333H4V12.6667H11.3333V20H12.6667V12.6667H20V11.3333Z"
            fill="currentColor"
        />
    </svg>
);
