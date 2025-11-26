import { ReactNode } from 'react';

import { SecondaryLayout, useLayout } from '@speeki/client-admin';

import { authService } from '@services/AuthService/AuthService';

interface DashboardLayoutProps {
    children: ReactNode;
    contentLoading?: boolean;
    hideFooter?: boolean;
    skeletonComponent?: ReactNode;
}

export const DashboardLayout = ({
    children,
    contentLoading,
    hideFooter,
    skeletonComponent,
}: DashboardLayoutProps) => {
    const props = useLayout({
        onLogout: () => authService.logout(),
    });

    return (
        <SecondaryLayout
            {...props}
            contentPadding={0}
            hideFooter={hideFooter}
            loading={props.loading || contentLoading}
            loadingComponent={skeletonComponent}
        >
            {children}
        </SecondaryLayout>
    );
};
