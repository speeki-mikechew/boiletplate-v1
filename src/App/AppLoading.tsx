import { ReactNode, useEffect, useState } from 'react';

import {
    DefaultLayoutSkeleton,
    useCheckIsLoggedIn,
} from '@speeki/client-admin';
import { useFeatureFlagsStatus } from '@speeki/feature-flags';
import { useEffectOnMountUnsafe } from '@speeki/react-hooks';

import { authService } from '@services/AuthService/AuthService';
import { sentry } from '@services/SentryService/SentryService';

interface AppLoadingProps {
    children: ReactNode;
}

/**
 * Add to this component only async stuff that is required for the proper working of the app.
 */
export const AppLoading = ({ children }: AppLoadingProps) => {
    const { flagsReady } = useFeatureFlagsStatus();

    const [initialAppLoading, setInitialAppLoading] = useState(true);

    const { checkIsLoggedIn, checkIsLoggedInLoading } =
        // @ts-expect-error FIXME: instance class type
        useCheckIsLoggedIn(authService, {
            onAfterUserQuery: () => {
                void sentry.setUser();
            },
        });

    const loading = !flagsReady || checkIsLoggedInLoading;

    //TODO: add permission check when available
    const hasAccess = true;

    useEffectOnMountUnsafe(() => {
        void checkIsLoggedIn();
    });

    useEffect(() => {
        if (loading || !initialAppLoading) return;

        if (!hasAccess) {
            window.location.href = window.location.origin;
            return;
        }

        setInitialAppLoading(false);
    }, [loading]);

    return (
        <>
            {loading || initialAppLoading ? (
                <DefaultLayoutSkeleton />
            ) : (
                children
            )}
        </>
    );
};
