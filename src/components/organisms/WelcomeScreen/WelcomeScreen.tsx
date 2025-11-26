import {
    AIChatInput,
    FileElement,
} from '@components/molecules/AIChatInput/AIChatInput';
import { FeatureCard } from '@components/atoms/FeatureCard/FeatureCard';
import { IdeaIcon } from '@assets/icons/IdeaIcon';
import { FEATURE_CARDS } from '@components/templates/ChatLayout/ChatLayout.mock';

import starsImage from '@assets/images/dashboard/stars.svg';

export interface WelcomeScreenProps {
    onSubmit: (params: {
        attachedFiles: FileElement[];
        inputValue: string;
    }) => void;
}

export const WelcomeScreen = ({ onSubmit }: WelcomeScreenProps) => {
    return (
        <div className="flex h-full flex-1 flex-col overflow-y-auto bg-[var(--color-neutral-white)]">
            {/* Header */}
            <div className="shrink-0 px-6 py-4">
                <h2 className="typo-h5_18_26 text-[var(--color-text-primary)]">
                    Nicole AI Assistant
                </h2>
            </div>
            <div className="flex flex-1 justify-center px-12 py-16">
                <div className="relative flex w-full max-w-[944px] flex-col">
                    {/* Stars - positioned absolutely relative to entire content */}
                    <img
                        alt="AI Stars"
                        className="absolute top-[-16px] left-[178px] size-[78px]"
                        src={starsImage}
                    />

                    {/* Title Section */}
                    <h1 className="font-secondary letter-spacing-0.6 m-0 w-[261px] text-[40px] leading-[52px] font-normal">
                        Hi, I'm Nicole
                    </h1>

                    {/* Description */}
                    <p className="typo-p_16_24 mt-6 mb-6 max-w-[738px] text-[var(--color-text-secondary)]">
                        I can help you make the most of your non-financial
                        assets across the Speeki platform — including your
                        programmes, topics, and metrics.
                    </p>

                    {/* Features Section */}
                    <div className="flex flex-col gap-4">
                        <p className="typo-p_16_24 text-[var(--color-text-secondary)]">
                            With me, you can:
                        </p>

                        {/* Feature Cards - 4 columns in 1 row */}
                        <div className="grid grid-cols-4 gap-4">
                            {FEATURE_CARDS.map((card, index) => (
                                <FeatureCard
                                    alt={card.alt}
                                    className={
                                        index === 2 || index === 3
                                            ? 'gap-6 p-4'
                                            : ''
                                    }
                                    image={card.image}
                                    key={card.id}
                                    title={card.title}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Tips Note */}
                    <div className="mt-4 flex items-center gap-1 py-2">
                        <IdeaIcon />
                        <p className="typo-h6_14_20 text-[var(--color-text-secondary)]">
                            You can also upload files for me to reference — but
                            these won't update your system data directly.
                        </p>
                    </div>

                    <div className="mt-12">
                        <AIChatInput onSubmit={onSubmit} />
                    </div>
                </div>
            </div>
        </div>
    );
};

WelcomeScreen.displayName = 'WelcomeScreen';
