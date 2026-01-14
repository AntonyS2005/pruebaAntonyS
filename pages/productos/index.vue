<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductoStore } from '~/stores/producto'
import { useMarcaStore } from '~/stores/marca'
import type { Producto } from '~/types/producto'
import ProductoDialog from '~/components/productos/ProductoDialog.vue'

// --- 1. Configuración y Stores ---
const productoStore = useProductoStore()
const marcaStore = useMarcaStore()

const terminoBusqueda = ref('')
const mostrarDialogoForm = ref(false)
const mostrarDialogoEliminar = ref(false)
const itemSeleccionado = ref<Producto | null>(null)

// --- 2. Carga de Datos ---
onMounted(async () => {
    try {
        await Promise.all([
            productoStore.fetchProductos(),
            marcaStore.fetchMarcas()
        ])
    } catch (error) {
        console.error("Error cargando datos:", error)
    }
})

// --- 3. Definición de Columnas (Headers) ---
// Usamos 'any' en el array para que TypeScript no pelee con definiciones estrictas de Vuetify
const headers: any[] = [
    { title: 'ID', align: 'start', key: 'idProducto' },
    { title: 'Marca', align: 'start', key: 'idMarca' },
    { title: 'Producto', align: 'start', key: 'nombre' },
    { title: 'Costo', align: 'start', key: 'costo' },
    { title: 'Stock', align: 'start', key: 'stock' },
    { title: 'Estado', align: 'center', key: 'activo' },
    { title: '', align: 'end', key: 'actions', sortable: false },
]

// --- 4. Funciones Auxiliares ---
const obtenerNombreMarca = (id: number) => {
    if (!marcaStore.marcas) return '...'
    const marca = marcaStore.marcas.find(m => m.idMarca === id)
    return marca ? marca.nombre : 'N/A'
}

const ejecutarBusqueda = async () => {
    await productoStore.buscarProductos(terminoBusqueda.value)
}

// --- 5. Lógica del CRUD ---
const abrirCrear = () => {
    itemSeleccionado.value = null
    mostrarDialogoForm.value = true
}

const abrirEditar = (item: Producto) => {
    // CORRECCIÓN: Usamos el item directo, sin .raw
    itemSeleccionado.value = { ...item }
    mostrarDialogoForm.value = true
}

const abrirEliminar = (item: Producto) => {
    // CORRECCIÓN: Usamos el item directo
    itemSeleccionado.value = { ...item }
    mostrarDialogoEliminar.value = true
}

const procesarGuardado = async (datos: Partial<Producto>) => {
    try {
        if (itemSeleccionado.value?.idProducto) {
            // Editar
            const prodActualizado = { ...itemSeleccionado.value, ...datos } as Producto
            await productoStore.actualizarProducto(prodActualizado)
        } else {
            // Crear
            const nuevoProd = {
                ...datos,
                activo: 1,
                usuarioIng: 'SISTEMA',
                fechaIng: new Date().toISOString()
            }
            await productoStore.crearProducto(nuevoProd)
        }
        mostrarDialogoForm.value = false
    } catch (e) {
        console.error("Error al guardar:", e)
    }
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
    <v-container fluid class="pa-6 bg-deep-slate fill-height align-start">

        <v-row class="mb-6 align-center">
            <v-col cols="12" md="8">
                <div class="d-flex align-center">
                    <div class="glow-icon-container me-4">
                        <v-icon icon="mdi-cube-scan" color="cyan-accent-3" size="32"></v-icon>
                    </div>
                    <div>
                        <h1 class="text-h4 font-weight-bold text-white">Inventario</h1>
                        <div class="d-flex align-center mt-1">
                            <v-badge dot color="success" inline class="me-2"></v-badge>
                            <span class="text-caption text-grey-lighten-1">Sistema Operativo</span>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" md="4" class="text-right">
                <v-btn prepend-icon="mdi-plus" color="primary" class="btn-neon" height="45" rounded="lg"
                    @click="abrirCrear">
                    Nuevo Item
                </v-btn>
            </v-col>
        </v-row>

        <v-card class="glass-panel" elevation="0">

            <v-toolbar color="transparent" class="px-4 py-3" height="auto">
                <v-text-field v-model="terminoBusqueda" prepend-inner-icon="mdi-magnify"
                    placeholder="Buscar ID, nombre..." variant="outlined" density="compact"
                    bg-color="rgba(30, 41, 59, 0.5)" class="search-input custom-field" hide-details rounded="lg"
                    style="max-width: 350px;" @click:append-inner="ejecutarBusqueda"
                    @keydown.enter="ejecutarBusqueda"></v-text-field>

                <v-spacer></v-spacer>

                <v-btn icon variant="text" color="grey-lighten-2" @click="productoStore.fetchProductos">
                    <v-icon>mdi-refresh</v-icon>
                </v-btn>
            </v-toolbar>

            <v-data-table :headers="headers" :items="productoStore.productos" :loading="productoStore.loading"
                class="bg-transparent table-hover-effect" hover>
                <template v-slot:item.idMarca="{ item }">
                    <v-chip size="small" variant="outlined" color="purple-accent-2">
                        {{ obtenerNombreMarca(item.idMarca) }}
                    </v-chip>
                </template>

                <template v-slot:item.costo="{ item }">
                    <span class="text-body-2 font-weight-bold text-green-accent-3">
                        Q{{ Number(item.costo).toFixed(2) }}
                    </span>
                </template>

                <template v-slot:item.stock="{ item }">
                    <div class="d-flex flex-column" style="width: 100px;">
                        <div class="d-flex justify-space-between text-caption mb-1">
                            <span>{{ item.stock }} unid.</span>
                        </div>
                        <v-progress-linear :model-value="item.stock" :color="item.stock < 5 ? 'error' : 'cyan'"
                            height="4" rounded></v-progress-linear>
                    </div>
                </template>

                <template v-slot:item.activo="{ item }">
                    <div class="d-flex justify-center">
                        <v-chip :color="item.activo === 1 ? 'success' : 'grey'" size="x-small" variant="flat"
                            class="text-uppercase font-weight-bold">
                            {{ item.activo === 1 ? 'Activo' : 'Baja' }}
                        </v-chip>
                    </div>
                </template>

                <template v-slot:item.actions="{ item }">
                    <div class="d-flex justify-end gap-2">
                        <v-btn icon="mdi-pencil-outline" size="small" variant="text" color="blue-lighten-3"
                            @click="abrirEditar(item)"></v-btn>
                        <v-btn icon="mdi-trash-can-outline" size="small" variant="text" color="red-lighten-3"
                            @click="abrirEliminar(item)"></v-btn>
                    </div>
                </template>

                <template v-slot:no-data>
                    <div class="pa-8 text-center">
                        <v-icon icon="mdi-database-off" size="40" color="grey-darken-2" class="mb-3"></v-icon>
                        <p class="text-grey">No se encontraron datos.</p>
                        <v-btn color="primary" variant="text" size="small" class="mt-2"
                            @click="productoStore.fetchProductos">
                            Recargar
                        </v-btn>
                    </div>
                </template>

            </v-data-table>
        </v-card>

        <ProductoDialog v-model="mostrarDialogoForm" :producto-editar="itemSeleccionado" @guardar="procesarGuardado" />

        <v-dialog v-model="mostrarDialogoEliminar" max-width="400" transition="dialog-bottom-transition" persistent>
            <v-card class="glass-dialog pa-6 rounded-xl text-center border-red-glow">

                <div class="d-flex justify-center mb-6">
                    <div class="glow-circle-error">
                        <v-icon icon="mdi-delete-empty-outline" size="48" color="red-accent-2"></v-icon>
                    </div>
                </div>

                <h3 class="text-h5 font-weight-bold text-white mb-2">¿Eliminar Producto?</h3>

                <p class="text-grey-lighten-1 text-body-1 mb-6">
                    Estás a punto de eliminar del inventario: <br>
                    <span class="text-red-accent-2 font-weight-black text-h6">{{ itemSeleccionado?.nombre }}</span>.
                    <br><span class="text-caption text-grey-darken-1">Esta acción es irreversible.</span>
                </p>

                <div class="d-flex justify-center gap-4">
                    <v-btn color="grey-lighten-1" variant="text" class="text-none font-weight-medium"
                        @click="mostrarDialogoEliminar = false">
                        Cancelar
                    </v-btn>

                    <v-btn color="red-accent-2" variant="flat" class="btn-neon-error text-none px-6" rounded="lg"
                        @click="confirmarEliminar">
                        Sí, Eliminar
                    </v-btn>
                </div>
            </v-card>
        </v-dialog>

    </v-container>
</template>

<style scoped>
/* --- ESTILOS AESTHETIC / GLASSMORPHISM --- */

.bg-deep-slate {
    background-color: #0F172A;
}

/* Panel de Vidrio */
.glass-panel {
    background: rgba(30, 41, 59, 0.4) !important;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

/* Botón Neón */
.btn-neon {
    box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);
    transition: all 0.3s ease;
    text-transform: none;
    letter-spacing: 0.5px;
    font-weight: 600;
}

.btn-neon:hover {
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
    transform: translateY(-1px);
}

/* Input Personalizado */
.custom-field :deep(.v-field__outline__start),
.custom-field :deep(.v-field__outline__end),
.custom-field :deep(.v-field__outline__notch) {
    border-color: rgba(255, 255, 255, 0.1) !important;
}

/* Tabla: Hover y Colores */
.table-hover-effect :deep(tbody tr:hover) {
    background-color: rgba(255, 255, 255, 0.03) !important;
}

.table-hover-effect :deep(th) {
    color: #94A3B8 !important;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    background-color: rgba(15, 23, 42, 0.5) !important;
}

.table-hover-effect :deep(td) {
    color: #E2E8F0 !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
}

.glow-icon-container {
    background: rgba(34, 211, 238, 0.1);
    padding: 10px;
    border-radius: 12px;
    border: 1px solid rgba(34, 211, 238, 0.2);
}

/* --- ESTILOS MODAL ELIMINAR --- */

.glass-dialog {
    background: #1e293b !important;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.border-red-glow {
    border: 1px solid rgba(255, 82, 82, 0.3) !important;
}

.glow-circle-error {
    background: rgba(255, 82, 82, 0.1);
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 30px rgba(255, 82, 82, 0.2);
    border: 1px solid rgba(255, 82, 82, 0.2);
}

.btn-neon-error {
    box-shadow: 0 0 15px rgba(255, 82, 82, 0.4);
    letter-spacing: 0.5px;
    font-weight: 700;
    color: white !important;
    transition: all 0.3s ease;
}

.btn-neon-error:hover {
    box-shadow: 0 0 25px rgba(255, 82, 82, 0.6);
    transform: translateY(-2px);
}
</style>