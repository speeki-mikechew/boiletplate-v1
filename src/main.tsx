import '@speeki/frontend-sentry/instrument';

import React from 'react';
import ReactDOM from 'react-dom/client';

import { AppInitializer } from './App/AppInitializer.tsx';

import '@components/ions/global.css';

import { reportWebVitals } from '@utils/reportWebVitals.ts';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AppInitializer />
    </React.StrictMode>,
);

reportWebVitals();
