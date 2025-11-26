export interface AiStarsIconProps {
    className?: string;
    size?: number;
}

export const AIStarsIcon = ({ className, size = 24 }: AiStarsIconProps) => (
    <svg
        className={className}
        fill="none"
        height={size}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M9 18L12.0007 12.0007L18 9L12.0007 5.99929L9 0L5.99929 5.99929L0 9L5.99929 12.0007L9 18Z"
            fill="#5D00F5"
        />
        <path
            d="M19.5 24L21.0004 21.0004L24 19.5L21.0004 17.9996L19.5 15L17.9996 17.9996L15 19.5L17.9996 21.0004L19.5 24Z"
            fill="#5D00F5"
        />
    </svg>
);
