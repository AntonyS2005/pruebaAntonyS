import type { Producto } from "~/types/producto";
import { ENDPOINTS } from "~/utils/apiEndpoints";

// Interfaces de respuesta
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
  const BASE_URL = "https://localhost:7197";

  // 1. Obtener Todos
  const obtenerTodos = async (): Promise<Producto[]> => {
    try {
      const response = await $fetch<ApiResponseList<Producto>>(
        BASE_URL + ENDPOINTS.PRODUCTO.BUSCAR
      );
      return response.datos || [];
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      return [];
    }
  };

  // 2. NUEVO: Buscar por ID
  const buscarPorId = async (id: number): Promise<Producto[]> => {
    try {
      const response = await $fetch<ApiResponseSingle<Producto>>(
        BASE_URL + ENDPOINTS.PRODUCTO.BUSCAR_ID(id)
      );
      if (response && response.datos) {
        return [response.datos]; // Devolvemos array con 1 elemento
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
    });
  };

  const actualizar = async (producto: Producto): Promise<void> => {
    await $fetch(BASE_URL + ENDPOINTS.PRODUCTO.MODIFICAR, {
      method: "PUT",
      body: producto,
    });
  };

  const eliminar = async (producto: Producto): Promise<void> => {
    const productoDesactivado = { ...producto, activo: 0 };
    await actualizar(productoDesactivado);
  };

  return {
    obtenerTodos,
    buscarPorId, // <--- No olvides exportarlo
    crear,
    actualizar,
    eliminar,
  };
};
