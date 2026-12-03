import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {VitePWA} from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        VitePWA(
            {
                registerType: 'autoUpdate',
                manifest: {
                    name: 'Finance Fin',
                    short_name: 'FinFin',
                    theme_color: '#0f8fb0',
                    icons: [
                        {src: '/dolphin_teal_144.png', sizes: '144x144', type: 'image/png'},
                        {src: '/dolphin_teal_512.png', sizes: '512x512', type: 'image/png'}
                    ]
                }
            }
        )
    ],
    resolve: {
        tsconfigPaths: true,
    },
});
