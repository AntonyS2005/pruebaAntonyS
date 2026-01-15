import type { Producto } from "~/types/producto";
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

export const useProductoService = () => {
  const BASE_URL = "https://localhost:7146";
  const authStore = useAuthStore(); // <--- Accedemos al store de Pinia

  const getHeaders = () => ({
    Authorization: `Bearer ${authStore.token}`,
    "Content-Type": "application/json",
  });

  const obtenerTodos = async (): Promise<Producto[]> => {
    try {
      const response = await $fetch<ApiResponseList<Producto>>(
        BASE_URL + ENDPOINTS.PRODUCTO.BUSCAR,
        { headers: getHeaders() } // <--- Agregamos el token
      );
      return response.datos || [];
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      return [];
    }
  };

  const buscarPorId = async (id: number): Promise<Producto[]> => {
    try {
      const response = await $fetch<ApiResponseSingle<Producto>>(
        BASE_URL + ENDPOINTS.PRODUCTO.BUSCAR_ID(id),
        { headers: getHeaders() } //
      );
      if (response && response.datos) {
        return [response.datos];
      }
      return [];
    } catch (error) {
      console.error("Error buscando producto por ID:", error);
      return [];
    }
  };

  const crear = async (producto: Partial<Producto>): Promise<void> => {
    await $fetch(BASE_URL + ENDPOINTS.PRODUCTO.GUARDAR, {
      method: "POST",
      body: producto,
      headers: getHeaders(),
    });
  };

  const actualizar = async (producto: Producto): Promise<void> => {
    await $fetch(BASE_URL + ENDPOINTS.PRODUCTO.MODIFICAR, {
      method: "PUT",
      body: producto,
      headers: getHeaders(),
    });
  };

  const eliminar = async (producto: Producto): Promise<void> => {
    const productoDesactivado = { ...producto, estado: 0 };
    await actualizar(productoDesactivado);
  };

  return {
    obtenerTodos,
    buscarPorId,
    crear,
    actualizar,
    eliminar,
  };
};
