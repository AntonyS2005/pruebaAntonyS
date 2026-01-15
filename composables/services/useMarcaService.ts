import type { Marca } from "~/types/marca";
import { ENDPOINTS } from "~/utils/apiEndpoints";
import { useAuthStore } from "~/stores/auth";

interface ApiResponseList<T> {
  status: number;
  error: string;
  datos: T[];
}

interface ApiResponseSingle<T> {
  status: number;
  error: string;
  datos: T;
}

export const useMarcaService = () => {
  const BASE_URL = "https://localhost:7146";
  const authStore = useAuthStore();

  const getHeaders = () => ({
    Authorization: `Bearer ${authStore.token}`,
    "Content-Type": "application/json",
  });

  const obtenerTodas = async (): Promise<Marca[]> => {
    try {
      const response = await $fetch<ApiResponseList<Marca>>(
        BASE_URL + ENDPOINTS.MARCA.BUSCAR,
        { headers: getHeaders() }
      );
      return response.datos || [];
    } catch (error) {
      console.error("Error obteniendo marcas:", error);
      return [];
    }
  };

  const buscarPorId = async (id: number): Promise<Marca[]> => {
    try {
      const response = await $fetch<ApiResponseSingle<Marca>>(
        BASE_URL + ENDPOINTS.MARCA.BUSCAR_ID(id),
        { headers: getHeaders() }
      );

      if (response && response.datos) {
        return [response.datos];
      }
      return [];
    } catch (error) {
      console.error("Error buscando marca por ID:", error);
      return [];
    }
  };

  const crear = async (marca: Partial<Marca>): Promise<void> => {
    await $fetch(BASE_URL + ENDPOINTS.MARCA.GUARDAR, {
      method: "POST",
      body: marca,
      headers: getHeaders(),
    });
  };

  const actualizar = async (marca: Marca): Promise<void> => {
    await $fetch(BASE_URL + ENDPOINTS.MARCA.MODIFICAR, {
      method: "PUT",
      body: marca,
      headers: getHeaders(),
    });
  };

  const eliminar = async (marca: Marca): Promise<void> => {
    const marcaDesactivada = { ...marca, activo: 0 };
    await actualizar(marcaDesactivada);
  };

  return {
    obtenerTodas,
    buscarPorId,
    crear,
    actualizar,
    eliminar,
  };
};
