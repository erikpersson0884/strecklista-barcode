import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {    // This loads the right file based on the mode (e.g., `.env.production`)
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [react()],
            define: {
            __API_BASE__: JSON.stringify(
                env.VITE_API_URL ??
                process.env.VITE_API_URL ??
                (process.env.NODE_ENV === 'test'
                    ? 'http://localhost:9999'
                    : (() => {
                        throw new Error('VITE_API_URL is not defined.');
                    })()),
            ),
        },
        server: {
            port: 3000,
                proxy: {
                    '/api': {
                        target: 'http://localhost:8080',
                        changeOrigin: true,
                        rewrite: (path) => path.replace(/^\/api/, ''),
                    },
                },
        },
        resolve: {
            alias: {
                '@': '/src',
            },
        },
    }
})
