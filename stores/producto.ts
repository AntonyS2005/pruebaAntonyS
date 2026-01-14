import { defineStore } from "pinia";
import type { Producto } from "~/types/producto";
import { useProductoService } from "~/composables/services/useProductoService";

export const useProductoStore = defineStore("producto", () => {
  const productos = ref<Producto[]>([]);
  const loading = ref(false);
  const servicio = useProductoService();

  // --- ACCIÓN INTELIGENTE DE BÚSQUEDA ---
  const buscarProductos = async (criterio: string) => {
    loading.value = true;
    try {
      if (!criterio || criterio.trim() === "") {
        // Vacío -> Traer todos
        productos.value = await servicio.obtenerTodos();
      } else if (!isNaN(Number(criterio))) {
        // Número -> Buscar por ID
        productos.value = await servicio.buscarPorId(Number(criterio));
      } else {
        // Texto -> Limpiar (API no soporta búsqueda por nombre de producto aún)
        productos.value = [];
      }
    } catch (error) {
      console.error("Store Producto: Error búsqueda", error);
      productos.value = [];
    } finally {
      loading.value = false;
    }
  };

  // Mantenemos fetchProductos como alias para recargar todo
  const fetchProductos = async () => {
    await buscarProductos("");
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
    buscarProductos, // <--- Exportamos la nueva acción
    crearProducto,
    actualizarProducto,
    eliminarProducto,
  };
});
