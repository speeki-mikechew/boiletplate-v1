import { defineConfig, loadEnv, ViteDevServer } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import tsconfigPaths from 'vite-tsconfig-paths';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

/**
 * nginx configuration adds '/' to the end of the URL if it's not present.
 * we need this plugin to mimic that behavior
 */
const rewriteBaseUrl = () => ({
    configureServer(server: ViteDevServer) {
        server.middlewares.use((req, res, next) => {
            const publicUrl = process.env.PUBLIC_URL?.endsWith('/')
                ? process.env.PUBLIC_URL
                : `${process.env.PUBLIC_URL}/`;
            if (!req.url?.endsWith('/') && `${req.url}/` === publicUrl) {
                // Redirect to the same URL with a slash added
                res.writeHead(302, { Location: `${req.url}/` });
                res.end();
            } else {
                next();
            }
        });
    },
    name: 'rewrite-base-url',
});

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        base: env.PUBLIC_URL || '/',
        build: {
            assetsDir: 'static',
            outDir: 'build',
            sourcemap: env.GENERATE_SOURCEMAP?.toLowerCase() === 'true',
        },
        define: {
            'process.env': Object.fromEntries(
                Object.entries(env).filter(
                    ([key]) =>
                        key.startsWith('REACT_APP') || key === 'PUBLIC_URL',
                ),
            ),
        },
        envPrefix: ['REACT_APP', 'PUBLIC_URL'],
        plugins: [
            tsconfigPaths(),
            react(),
            nodePolyfills(),
            rewriteBaseUrl(),
            tailwindcss(),
        ],
        resolve: {
            alias: {
                lodash: 'lodash-es',
            },
        },
        server: {
            port: 3000,
            hmr: {
                path: env.HMR_SOCKET_PATH,
            },
            allowedHosts: true,
        },
    };
});
