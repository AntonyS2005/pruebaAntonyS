import { defineStore } from "pinia";
import { useAuthService } from "~/composables/services/useAuthService";
import type { LoginRequest, Usuario } from "~/types/usuario";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<string | null>(null);
  const userId = ref<number | null>(null);
  const isLoggedIn = ref(false);
  const loading = ref(false);
  const servicio = useAuthService();

  const login = async (credentials: LoginRequest) => {
    loading.value = true;
    try {
      const response = await servicio.login(credentials);
      if (response && response.datos) {
        user.value = response.datos.usuario;
        userId.value = response.datos.id;
        isLoggedIn.value = true;

        localStorage.setItem("auth_user", user.value!);
        localStorage.setItem("auth_id", userId.value!.toString());
        return { success: true };
      }
      return { success: false, error: "Datos incorrectos" };
    } catch (error: any) {
      return {
        success: false,
        error: error.data?.error || "Error de conexión con el servidor",
      };
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    user.value = null;
    userId.value = null;
    isLoggedIn.value = false;
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_id");
    navigateTo("/login");
  };

  const initAuth = () => {
    if (process.client) {
      const savedUser = localStorage.getItem("auth_user");
      const savedId = localStorage.getItem("auth_id");
      if (savedUser && savedId) {
        user.value = savedUser;
        userId.value = parseInt(savedId);
        isLoggedIn.value = true;
      }
    }
  };

  return {
    user,
    userId,
    isLoggedIn,
    loading,
    login,
    logout,
    initAuth,
  };
});
