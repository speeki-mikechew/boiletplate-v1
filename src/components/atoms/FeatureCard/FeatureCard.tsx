import React from 'react';
import { cn } from '@assets/lib/utils';

export interface FeatureCardProps {
    alt: string;
    className?: string;
    image: string;
    title: string;
}

const FeatureCardComponent = ({
    alt,
    className,
    image,
    title,
}: FeatureCardProps) => {
    return (
        <div
            className={cn(
                'flex flex-col items-center gap-4 rounded-3xl bg-[var(--color-tertiary-background)] px-4 py-6 text-center',
                className,
            )}
        >
            <img alt={alt} className="h-[77px] w-auto" src={image} />
            <p className="typo-h6_14_20 text-center font-bold text-[var(--color-text-primary)]">
                {title}
            </p>
        </div>
    );
};

export const FeatureCard = React.memo(FeatureCardComponent);

FeatureCard.displayName = 'FeatureCard';
