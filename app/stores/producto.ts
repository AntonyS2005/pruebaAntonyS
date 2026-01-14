import { defineStore } from "pinia";
import type { Producto } from "~/types/producto";

import { useProductoService } from "~/composables/services/useProductoService";

export const useProductoStore = defineStore("producto", () => {
  const productos = ref<Producto[]>([]);
  const loading = ref(false);

  const servicio = useProductoService();

  const fetchProductos = async () => {
    loading.value = true;
    try {
      productos.value = await servicio.obtenerTodos();
    } catch (error) {
      console.error("Store Producto: Error al cargar", error);
    } finally {
      loading.value = false;
    }
  };

  const crearProducto = async (producto: Partial<Producto>) => {
    try {
      await servicio.crear(producto);
      await fetchProductos();
    } catch (error) {
      console.error("Store Producto: Error al crear", error);
      throw error;
    }
  };

  const actualizarProducto = async (producto: Producto) => {
    try {
      await servicio.actualizar(producto);
      await fetchProductos();
    } catch (error) {
      console.error("Store Producto: Error al actualizar", error);
      throw error;
    }
  };

  const eliminarProducto = async (producto: Producto) => {
    try {
      await servicio.eliminar(producto);
      await fetchProductos();
    } catch (error) {
      console.error("Store Producto: Error al eliminar", error);
      throw error;
    }
  };

  return {
    productos,
    loading,
    fetchProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
  };
});
