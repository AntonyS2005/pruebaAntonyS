import type { Producto } from "~/types/producto";
import { ENDPOINTS } from "~/utils/apiEndpoints";

interface ApiResponse<T> {
  status: number;
  error: string;
  datos: T[];
}

export const useProductoService = () => {
  const BASE_URL = "https://localhost:7197";

  const obtenerTodos = async (): Promise<Producto[]> => {
    try {
      const response = await $fetch<ApiResponse<Producto>>(
        BASE_URL + ENDPOINTS.PRODUCTO.BUSCAR
      );

      return response.datos || [];
    } catch (error) {
      console.error("Error obteniendo productos:", error);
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
    crear,
    actualizar,
    eliminar,
  };
};
