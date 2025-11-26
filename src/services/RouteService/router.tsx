/* eslint-disable sort-keys-custom-order-fix/sort-keys-custom-order-fix */
import { createBrowserRouter, Navigate, RouteObject } from 'react-router-dom';
import { App } from 'src/App/App';

import { resolveEnv } from '@speeki/frontend-utils';

import { DashboardPage } from '@pages/DashboardPage/DashboardPage';
import * as Sentry from '@sentry/react';

export const sentryCreateBrowserRouter =
    Sentry.wrapCreateBrowserRouter(createBrowserRouter);

export const routes: RouteObject[] = [
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                //TODO: add permission route when permission available
                element: <DashboardPage />,
            },

            {
                path: '*',
                element: <Navigate replace to="/" />,
            },
        ],
    },
];

const publicUrl = resolveEnv('PUBLIC_URL');

export const router = sentryCreateBrowserRouter(routes, {
    basename: publicUrl.endsWith('/') ? publicUrl : `${publicUrl}/`,
});
