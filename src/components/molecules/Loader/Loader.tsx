import { cn } from '@assets/lib/utils';

interface LoaderProps {
    center?: boolean;
    className?: string;
    color?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'success';
    size?: number;
}

export const LOADER_TILE_COUNT = 8;
export const LOADER_RATIO = 150 / 200;

/**
 * Animated spinner loader component with configurable colors and sizes
 *
 * @param size - Size of the loader in pixels (default: 24)
 * @param color - Color variant of the loader ('primary' | 'secondary' | 'tertiary' | 'error' | 'success')
 * @param center - When true, centers the loader horizontally within its container
 * @param className - Additional CSS classes to apply to the loader
 */
export const Loader = ({
    center = false,
    className = '',
    color = 'secondary',
    size = 24,
}: LoaderProps) => {
    const colorClasses = {
        error: 'bg-semantic-error',
        primary: 'bg-neutral-white',
        secondary: 'bg-text-assistive',
        success: 'bg-semantic-success',
        tertiary: 'bg-tertiary-default',
    };

    const loaderSize = Math.round(size * LOADER_RATIO);
    const tileSize = Math.round((40 * size) / 200);
    const tileWidth = Math.round((16 * size) / 200);

    return (
        <span
            className={cn(
                'inline-flex',
                center && 'block text-center',
                className,
            )}
        >
            <span
                className="relative z-[9] inline-block animate-spin"
                style={{
                    animationDuration: `${LOADER_TILE_COUNT}s`,
                    animationIterationCount: 'infinite',
                    animationTimingFunction: 'linear',
                    height: `${loaderSize}px`,
                    width: `${loaderSize}px`,
                }}
            >
                <span
                    className="absolute top-1/2 left-1/2 inline-block -translate-x-1/2 -translate-y-1/2"
                    style={{
                        height: `${size}px`,
                        width: `${size}px`,
                    }}
                >
                    <span className="relative inline-block h-full w-full transform-gpu">
                        {[...Array(LOADER_TILE_COUNT).keys()].map(
                            (_, index) => {
                                const rotation =
                                    (index * 360) / LOADER_TILE_COUNT;
                                const delay =
                                    -1 + (index * 1) / LOADER_TILE_COUNT;

                                return (
                                    <span
                                        className={cn(
                                            'absolute inline-block animate-pulse rounded-lg',
                                            colorClasses[color],
                                        )}
                                        key={index}
                                        style={{
                                            animationDelay: `${delay}s`,
                                            animationDirection: 'alternate',
                                            animationDuration: '1s',
                                            animationIterationCount: 'infinite',
                                            animationTimingFunction: 'linear',
                                            height: `${tileSize}px`,
                                            left: `${Math.round((92 * size) / 200)}px`,
                                            top: `${Math.round((32 * size) / 200)}px`,
                                            transform: `rotate(${rotation}deg)`,
                                            transformOrigin: `${Math.round((8 * size) / 200)}px ${Math.round((68 * size) / 200)}px`,
                                            width: `${tileWidth}px`,
                                        }}
                                    />
                                );
                            },
                        )}
                    </span>
                </span>
            </span>
        </span>
    );
};
