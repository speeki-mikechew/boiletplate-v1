/* eslint-disable no-console */
import { __DEV__ } from '@speeki/frontend-utils';

export const reportWebVitals = () => {
    if (__DEV__) {
        void import('web-vitals').then(
            ({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
                onCLS(console.log);
                onINP(console.log);
                onFCP(console.log);
                onLCP(console.log);
                onTTFB(console.log);
            },
        );
    }
};
