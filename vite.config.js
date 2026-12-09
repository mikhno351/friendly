import { defineConfig } from 'vite';

import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

import appConfig from './app.config.js';

import { fileURLToPath } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
    base: '/friendly',
    css: {
        modules: {
            generateScopedName: '[hash:base64:8]',
        },
    },
    define: {
        __CONFIG__: JSON.stringify(appConfig),
    },
    resolve: {
        alias: {
            '@src': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    plugins: [react(), svgr()],
});
