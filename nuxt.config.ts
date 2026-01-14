// nuxt.config.ts
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

  // --- MÓDULOS ---
  modules: [
    "@pinia/nuxt",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        config.plugins = config.plugins || [];
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
  ],

  // --- CONFIGURACIÓN DE VITE PARA VUETIFY ---
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },

  // --- BUILD ---
  build: {
    transpile: ["vuetify"],
  },
});
