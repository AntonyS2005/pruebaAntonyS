<script setup lang="ts">
// No necesitas lógica compleja aquí, solo el template y estilos
</script>

<template>
    <v-container fluid
        class="fill-height bg-deep-slate d-flex flex-column align-center justify-center text-center pa-0 overflow-hidden position-relative">

        <div class="glow-effect glow-1"></div>
        <div class="glow-effect glow-2"></div>
        <div class="grid-overlay"></div>

        <v-card max-width="600" class="glass-card pa-8 animate__animated animate__fadeInUp position-relative">
            <div class="d-flex justify-center mb-6">
                <v-avatar size="120" class="elevation-10"
                    style="background: rgba(15, 23, 42, 0.8); border: 2px solid #38BDF8; box-shadow: 0 0 30px rgba(56, 189, 248, 0.4);">
                    <v-icon icon="mdi-nuxt" size="80" color="cyan-accent-3" class="rotating-icon"></v-icon>
                </v-avatar>
            </div>

            <h1 class="text-h3 font-weight-black text-white mb-2 tracking-wide">
                Prueba <span class="text-cyan-accent-3">Antony</span>
            </h1>

            <p class="text-body-1 text-grey-lighten-1 mb-8">
                Gestión de inventario y marcas con tecnología moderna.
            </p>

            <v-row dense>
                <v-col cols="12" sm="6">
                    <v-btn block color="cyan-accent-3" variant="flat" size="large"
                        class="btn-neon text-black font-weight-bold" to="/productos">
                        Productos
                    </v-btn>
                </v-col>
                <v-col cols="12" sm="6">
                    <v-btn block color="white" variant="outlined" size="large" class="border-opacity-50" to="/marcas">
                        Marca
                    </v-btn>
                </v-col>
            </v-row>
        </v-card>
    </v-container>
</template>

<style scoped>
/* --- FONDO PRINCIPAL --- */
.bg-deep-slate {
    background-color: #0F172A;
    /* Mismo color base que tus tablas */
    position: relative;
    z-index: 1;
}

/* Trama decorativa de fondo (opcional) */
.grid-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 30px 30px;
    opacity: 0.1;
    z-index: -1;
}

/* --- TARJETA DE VIDRIO (Glassmorphism) --- */
.glass-card {
    background: rgba(30, 41, 59, 0.4) !important;
    /* Semi-transparente */
    backdrop-filter: blur(12px) !important;
    /* Efecto borroso */
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    border-radius: 24px !important;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
    z-index: 2;
}

/* --- BOTÓN NEÓN --- */
.btn-neon {
    box-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
    transition: all 0.3s ease;
}

.btn-neon:hover {
    box-shadow: 0 0 30px rgba(34, 211, 238, 0.6);
    transform: translateY(-2px);
}

/* --- EFECTOS DE FONDO (GLOWS) --- */
.glow-effect {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    filter: blur(100px);
    z-index: 0;
    opacity: 0.6;
}

.glow-1 {
    top: -10%;
    left: 10%;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, rgba(0, 0, 0, 0) 70%);
}

.glow-2 {
    bottom: -10%;
    right: 10%;
    background: radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(0, 0, 0, 0) 70%);
}

/* --- TIPOGRAFÍA Y ANIMACIONES --- */
.tracking-wide {
    letter-spacing: 3px !important;
}

.rotating-icon {
    animation: float 6s ease-in-out infinite;
}

@keyframes float {
    0% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-10px) rotate(5deg);
    }

    100% {
        transform: translateY(0px) rotate(0deg);
    }
}

/* Utilidad para posicionamiento */
.position-relative {
    position: relative;
}
</style>