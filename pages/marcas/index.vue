<script setup lang="ts">
import { useMarcaStore } from '~/stores/marca'
import type { Marca } from '~/types/marca'
import MarcaDialog from '~/components/marcas/MarcaDialog.vue'

const marcaStore = useMarcaStore()

// Carga inicial (trae todas)
onMounted(async () => {
    await marcaStore.fetchMarcas()
})

const terminoBusqueda = ref('')

// NUEVA FUNCIÓN: Ejecuta la búsqueda en el servidor
const ejecutarBusqueda = async () => {
    await marcaStore.buscarMarcas(terminoBusqueda.value)
}

// ... (El resto de tu código: headers, modales, editar, eliminar sigue igual) ...
// Asegúrate de definir 'headers' con 'as const' como corregimos antes.
const headers = [
    { title: 'ID', key: 'idMarca', align: 'start' as const },
    { title: 'Nombre', key: 'nombre' },
    { title: 'Descripción', key: 'descripcion' },
    { title: 'Estado', key: 'activo' },
    { title: 'Acciones', key: 'actions', sortable: false, align: 'end' as const },
]

const mostrarDialogoForm = ref(false)
const mostrarDialogoEliminar = ref(false)
const itemSeleccionado = ref<Marca | null>(null)

const abrirCrear = () => {
    itemSeleccionado.value = null
    mostrarDialogoForm.value = true
}

const abrirEditar = (item: Marca) => {
    itemSeleccionado.value = item
    mostrarDialogoForm.value = true
}

const procesarGuardado = async (datos: Partial<Marca>) => {
    if (datos.idMarca) {
        const marcaActualizada = { ...itemSeleccionado.value, ...datos } as Marca
        await marcaStore.actualizarMarca(marcaActualizada)
    } else {
        const nuevaMarca = {
            ...datos,
            activo: 1,
            usuarioIng: 'SISTEMA',
            fechaIng: new Date().toISOString()
        }
        await marcaStore.crearMarca(nuevaMarca)
    }
}

const abrirEliminar = (item: Marca) => {
    itemSeleccionado.value = item
    mostrarDialogoEliminar.value = true
}

const confirmarEliminar = async () => {
    if (itemSeleccionado.value) {
        await marcaStore.eliminarMarca(itemSeleccionado.value)
        mostrarDialogoEliminar.value = false
        itemSeleccionado.value = null
    }
}
</script>

<template>
    <div>
        <v-row class="mb-4 align-center">
            <v-col>
                <h1 class="text-h4 font-weight-bold text-primary">Gestión de Marcas</h1>
            </v-col>
            <v-col class="text-right">
                <v-btn prepend-icon="mdi-plus" color="primary" @click="abrirCrear">
                    Nueva Marca
                </v-btn>
            </v-col>
        </v-row>

        <v-card elevation="2">
            <v-card-title>
                <v-text-field v-model="terminoBusqueda" append-inner-icon="mdi-magnify"
                    label="Buscar por ID (Presiona Enter)" single-line hide-details variant="outlined" density="compact"
                    @click:append-inner="ejecutarBusqueda" @keydown.enter="ejecutarBusqueda"></v-text-field>
            </v-card-title>

            <v-data-table :headers="headers" :items="marcaStore.marcas" :loading="marcaStore.loading"
                class="elevation-1">
                <template v-slot:item.activo="{ item }">
                    <v-chip :color="item.activo === 1 ? 'green' : 'red'" size="small" class="font-weight-bold">
                        {{ item.activo === 1 ? 'ACTIVO' : 'INACTIVO' }}
                    </v-chip>
                </template>

                <template v-slot:item.actions="{ item }">
                    <v-icon size="small" class="me-2" color="blue" @click="abrirEditar(item)">
                        mdi-pencil
                    </v-icon>
                    <v-icon size="small" color="red" @click="abrirEliminar(item)">
                        mdi-delete
                    </v-icon>
                </template>

                <template v-slot:no-data>
                    <v-alert type="info" class="mt-4">
                        No se encontraron resultados (Busca por ID o deja vacío para ver todo)
                    </v-alert>
                    <v-btn color="primary" variant="text" @click="marcaStore.fetchMarcas">
                        Recargar Todo
                    </v-btn>
                </template>
            </v-data-table>
        </v-card>

        <MarcaDialog v-model="mostrarDialogoForm" :marca-editar="itemSeleccionado" @guardar="procesarGuardado" />

        <v-dialog v-model="mostrarDialogoEliminar" max-width="400">
            <v-card>
                <v-card-title class="text-h5">¿Eliminar Marca?</v-card-title>
                <v-card-text>
                    Estás a punto de desactivar la marca <strong>{{ itemSeleccionado?.nombre }}</strong>.
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="grey" variant="text" @click="mostrarDialogoEliminar = false">Cancelar</v-btn>
                    <v-btn color="red" variant="elevated" @click="confirmarEliminar">Sí, Eliminar</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>