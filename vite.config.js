import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const muapiProxy = {
    '/api': {
        target: 'https://api.muapi.ai',
        changeOrigin: true,
        secure: false
    }
};

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    server: { proxy: muapiProxy },
    // Same proxy for `npm run preview`, so the production build can be tested locally.
    preview: { proxy: muapiProxy }
});
