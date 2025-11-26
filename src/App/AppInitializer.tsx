import { RouterProvider } from 'react-router-dom';
import { client } from 'src/boot/apolloClient';

import { AppLoading } from './AppLoading';

import { FeatureFlagsProvider } from '@speeki/feature-flags';
import { WebThemeProvider } from '@speeki/theme';

import { GlobalStyle } from '@components/ions/global.styled';

import { router } from '@services/RouteService/router';

import { ApolloProvider } from '@apollo/client';

export const AppInitializer = () => (
    <FeatureFlagsProvider>
        <ApolloProvider client={client}>
            <WebThemeProvider variant={'default'}>
                <GlobalStyle />
                <AppLoading>
                    <RouterProvider router={router} />
                </AppLoading>
            </WebThemeProvider>
        </ApolloProvider>
    </FeatureFlagsProvider>
);
