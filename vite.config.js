import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    css: {
        preprocessorOptions: {
            scss: {
                // Bootstrap still uses deprecated Sass APIs internally; suppress dependency warnings.
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
            },
        },
    },
    build: {
        chunkSizeWarningLimit: 1800,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) {
                        return;
                    }

                    if (id.includes('/node_modules/ckeditor5/') || id.includes('/node_modules/@ckeditor/')) {
                        return 'ckeditor';
                    }

                    if (id.includes('/node_modules/laravel-echo/') || id.includes('/node_modules/pusher-js/')) {
                        return 'realtime';
                    }

                    if (id.includes('/node_modules/bootstrap/') || id.includes('/node_modules/@popperjs/')) {
                        return 'ui';
                    }

                    return 'vendor';
                },
            },
        },
    },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/css/admin.css','resources/sass/app.scss','resources/js/app.js' ],
            refresh: true,
        }),
    ],
});
