<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";

const authStore = useAuthStore();
const credentials = ref({ username: '', password: '' });
const errorMsg = ref('');
const showPassword = ref(false);

const handleLogin = async () => {
    if (!credentials.value.username || !credentials.value.password) {
        errorMsg.value = "Por favor, completa todos los campos.";
        return;
    }

    const result = await authStore.login(credentials.value);

    if (result.success) {
        navigateTo('/productos');
    } else {
        errorMsg.value = result.error;
    }
};
</script>

<template>
    <v-container fluid
        class="fill-height bg-deep-slate d-flex flex-column align-center justify-center text-center pa-0 overflow-hidden position-relative">

        <div class="glow-effect glow-1"></div>
        <div class="glow-effect glow-2"></div>
        <div class="grid-overlay"></div>

        <v-card max-width="500" width="100%"
            class="glass-card pa-8 animate__animated animate__fadeInUp position-relative">
            <div class="d-flex justify-center mb-6">
                <v-avatar size="100" class="elevation-10"
                    style="background: rgba(15, 23, 42, 0.8); border: 2px solid #38BDF8; box-shadow: 0 0 30px rgba(56, 189, 248, 0.4);">
                    <v-icon icon="mdi-shield-lock-outline" size="60" color="cyan-accent-3"
                        class="rotating-icon"></v-icon>
                </v-avatar>
            </div>

            <h1 class="text-h4 font-weight-black text-white mb-2 tracking-wide">
                SISTEMA <span class="text-cyan-accent-3">ANTONY</span>
            </h1>

            <p class="text-body-2 text-grey-lighten-1 mb-8">
                Ingresa tus credenciales para gestionar el inventario.
            </p>

            <v-form @submit.prevent="handleLogin">
                <v-text-field v-model="credentials.username" label="Usuario" variant="outlined" color="cyan-accent-3"
                    base-color="grey-lighten-1" prepend-inner-icon="mdi-account-circle-outline" class="mb-2 text-white"
                    hide-details="auto"></v-text-field>

                <v-text-field v-model="credentials.password" label="Contraseña"
                    :type="showPassword ? 'text' : 'password'" variant="outlined" color="cyan-accent-3"
                    base-color="grey-lighten-1" prepend-inner-icon="mdi-lock-open-outline"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showPassword = !showPassword" class="mb-4 text-white"
                    hide-details="auto"></v-text-field>

                <v-alert v-if="errorMsg" type="error" variant="tonal" density="compact"
                    class="mb-4 animate__animated animate__shakeX">
                    {{ errorMsg }}
                </v-alert>

                <v-btn block color="cyan-accent-3" variant="flat" size="x-large"
                    class="btn-neon text-black font-weight-bold mb-4" type="submit" :loading="authStore.loading">
                    INICIAR SESIÓN
                </v-btn>
            </v-form>

        </v-card>
    </v-container>
</template>

<style scoped>
/* Mantengo tus estilos originales e incluyo ajustes para los inputs */
.bg-deep-slate {
    background-color: #0F172A;
    position: relative;
    z-index: 1;
}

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

.glass-card {
    background: rgba(30, 41, 59, 0.4) !important;
    backdrop-filter: blur(12px) !important;
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    border-radius: 24px !important;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
}

.btn-neon {
    box-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
    transition: all 0.3s ease;
}

.btn-neon:hover {
    box-shadow: 0 0 30px rgba(34, 211, 238, 0.6);
    transform: translateY(-2px);
}

.glow-effect {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    filter: blur(100px);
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

.tracking-wide {
    letter-spacing: 3px !important;
}

.rotating-icon {
    animation: float 6s ease-in-out infinite;
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-10px) rotate(5deg);
    }
}

/* Estilo para que los inputs se vean bien en el fondo oscuro */
:deep(.v-field__outline) {
    --v-field-border-opacity: 0.3;
}
</style>