import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// GitHub Pages serves the site under /Song-Rebeca/. Override with BASE=/ for other hosts.
const base = process.env.BASE ?? "/Song-Rebeca/";

export default defineConfig({
  base,
  build: {
    target: "es2020",
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
  },
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false,
      manifest: {
        name: "Entre Mares",
        short_name: "Entre Mares",
        description: "Uma experiência musical para Rebeca Teles: o vinil que se torna oceano.",
        lang: "pt-BR",
        id: base,
        start_url: base,
        scope: base,
        display: "fullscreen",
        display_override: ["fullscreen", "standalone"],
        orientation: "any",
        background_color: "#07090b",
        theme_color: "#07090b",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
          { src: "icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
      },
      workbox: {
        // App shell, data, covers and narration are precached; the songs are cached on demand
        // (and all at once from the "ouvir sem internet" option) in the "em-audio" cache.
        globPatterns: ["**/*.{js,css,html,woff2,png,webp,jpg,svg,json}", "narration/*.m4a"],
        globIgnores: ["audio/**"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: "index.html",
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes("/audio/"),
            handler: "CacheFirst",
            options: {
              cacheName: "em-audio",
              rangeRequests: true,
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
});
