import { defineStore } from "pinia";
import type { Marca } from "~/types/marca";
import { useMarcaService } from "~/composables/services/useMarcaService";

export const useMarcaStore = defineStore("marca", () => {
  const marcas = ref<Marca[]>([]);
  const loading = ref(false);
  const servicio = useMarcaService();

  const buscarMarcas = async (criterio: string) => {
    loading.value = true;
    try {
      if (!criterio || criterio.trim() === "") {
        marcas.value = await servicio.obtenerTodas();
      } else if (!isNaN(Number(criterio))) {
        const id = Number(criterio);
        marcas.value = await servicio.buscarPorId(id);
      } else {
        marcas.value = [];
        console.warn("La API solo soporta búsqueda por ID numérico.");
      }
    } catch (error) {
      console.error("Store Marca: Error en búsqueda", error);
      marcas.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchMarcas = async () => {
    await buscarMarcas(""); //
  };

  const crearMarca = async (marca: Partial<Marca>) => {
    try {
      await servicio.crear(marca);
      await fetchMarcas();
    } catch (error) {
      console.error("Store Marca: Error al crear", error);
      throw error;
    }
  };

  const actualizarMarca = async (marca: Marca) => {
    try {
      await servicio.actualizar(marca);
      await fetchMarcas();
    } catch (error) {
      console.error("Store Marca: Error al actualizar", error);
      throw error;
    }
  };

  const eliminarMarca = async (marca: Marca) => {
    try {
      await servicio.eliminar(marca);
      await fetchMarcas();
    } catch (error) {
      console.error("Store Marca: Error al eliminar", error);
      throw error;
    }
  };

  return {
    marcas,
    loading,
    fetchMarcas,
    buscarMarcas,
    crearMarca,
    actualizarMarca,
    eliminarMarca,
  };
});
