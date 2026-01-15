import { defineStore } from "pinia";
import { useAuthService } from "~/composables/services/useAuthService";
import type { LoginRequest } from "~/types/usuario";

export const useAuthStore = defineStore("auth", () => {
  const token = useCookie("auth_token", { maxAge: 60 * 60 * 24 }); // Dura 1 día
  const user = useCookie("auth_user");
  const userId = useCookie("auth_id");

  const isLoggedIn = computed(() => !!token.value);
  const loading = ref(false);
  const servicio = useAuthService();

  const login = async (credentials: LoginRequest) => {
    loading.value = true;
    try {
      const response = await servicio.login(credentials);

      if (response && response.datos && response.datos.token) {
        token.value = response.datos.token;
        user.value = response.datos.usuario;
        userId.value = response.datos.id.toString();

        return { success: true };
      }
      return { success: false, error: "Credenciales inválidas" };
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
    token.value = null;
    user.value = null;
    userId.value = null;
    navigateTo("/login");
  };

  return {
    user,
    userId,
    token, 
    isLoggedIn,
    loading,
    login,
    logout,
  };
});
