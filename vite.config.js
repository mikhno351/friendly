import { defineConfig } from 'vite';

import react from '@vitejs/plugin-react';

import appConfig from './app.config.js';
import routeConfig from './route.config.js';

import { fileURLToPath } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
    base: '/friendly/',
    css: {
        modules: {
            generateScopedName: '[hash:base64:12]',
        }
    },
    define: {
        __CONFIG__: JSON.stringify(appConfig),
        __ROUTE__: JSON.stringify(routeConfig)
    },
    resolve: {
        alias: {
            '@src': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    plugins: [react()]
});
