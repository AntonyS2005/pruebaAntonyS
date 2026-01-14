// plugins/vuetify.ts
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    components,
    directives,
    theme: {
      defaultTheme: "darkModern", // Nombre de nuestro tema personalizado
      themes: {
        darkModern: {
          dark: true,
          colors: {
            background: "#0F172A", // Un azul muy oscuro (Slate 900), más elegante que el negro
            surface: "#1E293B", // Un poco más claro para las tarjetas
            primary: "#38BDF8", // Azul eléctrico (Sky 400)
            secondary: "#818CF8", // Índigo suave
            error: "#F87171",
            info: "#2DD4BF", // Teal neón
            success: "#34D399",
            warning: "#FBBF24",
          },
          variables: {
            "border-color": "#334155",
            "theme-keyboard-focus": "#38BDF8",
          },
        },
      },
    },
    icons: {
      defaultSet: "mdi",
      aliases,
      sets: {
        mdi,
      },
    },
    defaults: {
      // Hacemos que todos los componentes sean más redondeados y modernos por defecto
      VCard: {
        elevation: 10,
        rounded: "xl",
      },
      VBtn: {
        rounded: "lg",
        height: 44,
        fontWeight: "600",
        letterSpacing: "0.5px",
      },
      VTextField: {
        variant: "outlined",
        color: "primary",
      },
    },
  });

  nuxtApp.vueApp.use(vuetify);
});
