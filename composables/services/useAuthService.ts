import type { Usuario, LoginRequest } from "~/types/usuario";
import { ENDPOINTS } from "~/utils/apiEndpoints";

interface ApiResponseSingle<T> {
  status: number;
  error: string;
  datos: T;
}

export const useAuthService = () => {
  const BASE_URL = "https://localhost:7146";

  const login = async (credentials: LoginRequest): Promise<any> => {
    try {
      const response = await $fetch<ApiResponseSingle<any>>(
        BASE_URL + ENDPOINTS.USUARIO.LOGIN,
        {
          method: "POST",
          body: credentials,
        }
      );
      return response;
    } catch (error) {
      console.error("Error en login service:", error);
      throw error;
    }
  };

  const registrar = async (usuario: Partial<Usuario>): Promise<void> => {
    try {
      await $fetch(BASE_URL + ENDPOINTS.USUARIO.REGISTRO, {
        method: "POST",
        body: usuario,
      });
    } catch (error) {
      console.error("Error en registro service:", error);
      throw error;
    }
  };

  return {
    login,
    registrar,
  };
};
