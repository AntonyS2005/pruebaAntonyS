<script setup lang="ts">
import { useProductoStore } from '~/stores/producto'
import { useMarcaStore } from '~/stores/marca'
import type { Producto } from '~/types/producto'
import ProductoDialog from '~/components/productos/ProductoDialog.vue'

const productoStore = useProductoStore()
const marcaStore = useMarcaStore()

onMounted(async () => {
    // Cargamos todo al inicio
    await Promise.all([
        productoStore.fetchProductos(),
        marcaStore.fetchMarcas()
    ])
})

const obtenerNombreMarca = (id: number) => {
    const marca = marcaStore.marcas.find(m => m.idMarca === id)
    return marca ? marca.nombre : 'Marca no encontrada'
}

// Lógica de Búsqueda
const terminoBusqueda = ref('')

const ejecutarBusqueda = async () => {
    await productoStore.buscarProductos(terminoBusqueda.value)
}

const headers = [
    { title: 'ID', key: 'idProducto', align: 'start' as const },
    { title: 'Marca', key: 'idMarca' },
    { title: 'Nombre', key: 'nombre' },
    { title: 'Costo', key: 'costo' },
    { title: 'Stock', key: 'stock' },
    { title: 'Estado', key: 'activo' },
    { title: 'Acciones', key: 'actions', sortable: false, align: 'end' as const },
]

const mostrarDialogoForm = ref(false)
const mostrarDialogoEliminar = ref(false)
const itemSeleccionado = ref<Producto | null>(null)

const abrirCrear = () => {
    itemSeleccionado.value = null
    mostrarDialogoForm.value = true
}

const abrirEditar = (item: Producto) => {
    itemSeleccionado.value = item
    mostrarDialogoForm.value = true
}

const procesarGuardado = async (datos: Partial<Producto>) => {
    try {
        if (datos.idProducto) {
            const prodActualizado = { ...itemSeleccionado.value, ...datos } as Producto
            await productoStore.actualizarProducto(prodActualizado)
        } else {
            const nuevoProd = {
                ...datos,
                activo: 1,
                usuarioIng: 'SISTEMA',
                fechaIng: new Date().toISOString()
            }
            await productoStore.crearProducto(nuevoProd)
        }
    } catch (e) {
        console.error(e)
    }
}

const abrirEliminar = (item: Producto) => {
    itemSeleccionado.value = item
    mostrarDialogoEliminar.value = true
}

const confirmarEliminar = async () => {
    if (itemSeleccionado.value) {
        await productoStore.eliminarProducto(itemSeleccionado.value)
        mostrarDialogoEliminar.value = false
        itemSeleccionado.value = null
    }
}
</script>

<template>
    <div>
        <v-row class="mb-4 align-center">
            <v-col>
                <h1 class="text-h4 font-weight-bold text-primary">Gestión de Productos</h1>
            </v-col>
            <v-col class="text-right">
                <v-btn prepend-icon="mdi-plus" color="primary" @click="abrirCrear">
                    Nuevo Producto
                </v-btn>
            </v-col>
        </v-row>

        <v-card elevation="2">
            <v-card-title>
                <v-text-field v-model="terminoBusqueda" append-inner-icon="mdi-magnify"
                    label="Buscar por ID de Producto (Presiona Enter)" single-line hide-details variant="outlined"
                    density="compact" @click:append-inner="ejecutarBusqueda"
                    @keydown.enter="ejecutarBusqueda"></v-text-field>
            </v-card-title>

            <v-data-table :headers="headers" :items="productoStore.productos" :loading="productoStore.loading"
                class="elevation-1">

                <template v-slot:item.idMarca="{ value }">
                    <v-chip color="purple" variant="tonal" size="small">
                        {{ obtenerNombreMarca(value) }}
                    </v-chip>
                </template>

                <template v-slot:item.costo="{ value }">
                    <strong>Q{{ value.toFixed(2) }}</strong>
                </template>

                <template v-slot:item.activo="{ item }">
                    <v-chip :color="item.activo === 1 ? 'green' : 'red'" size="small" class="font-weight-bold">
                        {{ item.activo === 1 ? 'ACTIVO' : 'INACTIVO' }}
                    </v-chip>
                </template>

                <template v-slot:item.actions="{ item }">
                    <v-icon size="small" class="me-2" color="blue" @click="abrirEditar(item)">mdi-pencil</v-icon>
                    <v-icon size="small" color="red" @click="abrirEliminar(item)">mdi-delete</v-icon>
                </template>

                <template v-slot:no-data>
                    <v-alert class="mt-4" type="info">
                        No se encontraron resultados (Busca por ID o deja vacío para ver todo)
                    </v-alert>
                    <v-btn color="primary" variant="text" @click="productoStore.fetchProductos">Recargar Todo</v-btn>
                </template>
            </v-data-table>
        </v-card>

        <ProductoDialog v-model="mostrarDialogoForm" :producto-editar="itemSeleccionado" @guardar="procesarGuardado" />

        <v-dialog v-model="mostrarDialogoEliminar" max-width="400">
            <v-card>
                <v-card-title class="text-h5">¿Eliminar Producto?</v-card-title>
                <v-card-text>
                    Vas a eliminar: <strong>{{ itemSeleccionado?.nombre }}</strong>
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