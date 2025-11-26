export interface ThreeDotsIconProps {
    className?: string;
    size?: number;
}

export const ThreeDotsIcon = ({ className, size = 16 }: ThreeDotsIconProps) => {
    return (
        <svg
            className={className}
            fill="currentColor"
            height={size}
            viewBox="0 0 16 16"
            width={size}
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle cx="2.67" cy="8" r="1.33" />
            <circle cx="8" cy="8" r="1.33" />
            <circle cx="13.33" cy="8" r="1.33" />
        </svg>
    );
};
