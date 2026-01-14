<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMarcaStore } from '~/stores/marca'
import type { Marca } from '~/types/marca'
import MarcaDialog from '~/components/marcas/MarcaDialog.vue'

// --- 1. Configuración y Store ---
const marcaStore = useMarcaStore()
const terminoBusqueda = ref('')
const mostrarDialogoForm = ref(false)
const mostrarDialogoEliminar = ref(false)
const itemSeleccionado = ref<Marca | null>(null)

// --- 2. Carga Inicial ---
onMounted(async () => {
    try {
        await marcaStore.fetchMarcas()
    } catch (e) {
        console.error(e)
    }
})

// --- 3. Headers (con 'any' para evitar líos de TypeScript) ---
const headers: any[] = [
    { title: 'ID', key: 'idMarca', align: 'start' },
    { title: 'Nombre', key: 'nombre', align: 'start' },
    { title: 'Descripción', key: 'descripcion', align: 'start' },
    { title: 'Estado', key: 'activo', align: 'center' },
    { title: '', key: 'actions', sortable: false, align: 'end' },
]

// --- 4. Funciones Lógicas ---
const ejecutarBusqueda = async () => {
    await marcaStore.buscarMarcas(terminoBusqueda.value)
}

const abrirCrear = () => {
    itemSeleccionado.value = null
    mostrarDialogoForm.value = true
}

const abrirEditar = (item: Marca) => {
    itemSeleccionado.value = { ...item }
    mostrarDialogoForm.value = true
}

const abrirEliminar = (item: Marca) => {
    itemSeleccionado.value = { ...item }
    mostrarDialogoEliminar.value = true
}

const procesarGuardado = async (datos: Partial<Marca>) => {
    try {
        if (itemSeleccionado.value?.idMarca) {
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
        mostrarDialogoForm.value = false
    } catch (error) {
        console.error("Error al guardar marca:", error)
    }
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
    <v-container fluid class="pa-6 bg-deep-slate fill-height align-start">

        <v-row class="mb-6 align-center">
            <v-col cols="12" md="8">
                <div class="d-flex align-center">
                    <div class="glow-icon-container me-4">
                        <v-icon icon="mdi-tag-text-outline" color="purple-accent-2" size="32"></v-icon>
                    </div>
                    <div>
                        <h1 class="text-h4 font-weight-bold text-white">Marcas</h1>
                        <div class="d-flex align-center mt-1">
                            <v-badge dot color="purple-accent-2" inline class="me-2"></v-badge>
                            <span class="text-caption text-grey-lighten-1">Catálogo de Fabricantes</span>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" md="4" class="text-right">
                <v-btn prepend-icon="mdi-plus" color="purple-accent-3" class="btn-neon" height="45" rounded="lg"
                    @click="abrirCrear">
                    Nueva Marca
                </v-btn>
            </v-col>
        </v-row>

        <v-card class="glass-panel" elevation="0">

            <v-toolbar color="transparent" class="px-4 py-3" height="auto">
                <v-text-field v-model="terminoBusqueda" prepend-inner-icon="mdi-magnify"
                    placeholder="Buscar ID de Marca..." variant="outlined" density="compact"
                    bg-color="rgba(30, 41, 59, 0.5)" class="search-input custom-field" hide-details rounded="lg"
                    style="max-width: 350px;" @click:append-inner="ejecutarBusqueda"
                    @keydown.enter="ejecutarBusqueda"></v-text-field>

                <v-spacer></v-spacer>

                <v-tooltip text="Recargar datos" location="top">
                    <template v-slot:activator="{ props }">
                        <v-btn v-bind="props" icon variant="text" color="grey-lighten-2"
                            @click="marcaStore.fetchMarcas">
                            <v-icon>mdi-refresh</v-icon>
                        </v-btn>
                    </template>
                </v-tooltip>
            </v-toolbar>

            <v-data-table :headers="headers" :items="marcaStore.marcas" :loading="marcaStore.loading"
                class="bg-transparent table-hover-effect" hover>
                <template v-slot:item.nombre="{ item }">
                    <span class="text-body-1 font-weight-medium text-white">
                        {{ item.nombre }}
                    </span>
                </template>

                <template v-slot:item.descripcion="{ item }">
                    <span class="text-grey-lighten-1 text-body-2">
                        {{ item.descripcion || 'Sin descripción' }}
                    </span>
                </template>

                <template v-slot:item.activo="{ item }">
                    <div class="d-flex justify-center">
                        <v-chip :color="item.activo === 1 ? 'success' : 'grey'" size="x-small" variant="flat"
                            class="text-uppercase font-weight-bold letter-spacing-1">
                            {{ item.activo === 1 ? 'Activo' : 'Inactivo' }}
                        </v-chip>
                    </div>
                </template>

                <template v-slot:item.actions="{ item }">
                    <div class="d-flex justify-end gap-2">
                        <v-btn icon="mdi-pencil-outline" size="small" variant="text" color="purple-lighten-3"
                            @click="abrirEditar(item)"></v-btn>
                        <v-btn icon="mdi-trash-can-outline" size="small" variant="text" color="red-lighten-3"
                            @click="abrirEliminar(item)"></v-btn>
                    </div>
                </template>

                <template v-slot:no-data>
                    <div class="pa-8 text-center">
                        <v-icon icon="mdi-tag-off" size="40" color="grey-darken-2" class="mb-3"></v-icon>
                        <p class="text-grey">No se encontraron marcas.</p>
                        <v-btn color="purple-accent-2" variant="text" size="small" class="mt-2"
                            @click="marcaStore.fetchMarcas">
                            Recargar
                        </v-btn>
                    </div>
                </template>

            </v-data-table>
        </v-card>

        <MarcaDialog v-model="mostrarDialogoForm" :marca-editar="itemSeleccionado" @guardar="procesarGuardado" />

        <v-dialog v-model="mostrarDialogoEliminar" max-width="400" transition="dialog-bottom-transition" persistent>
            <v-card class="glass-dialog pa-6 rounded-xl text-center border-red-glow">

                <div class="d-flex justify-center mb-6">
                    <div class="glow-circle-error">
                        <v-icon icon="mdi-delete-empty-outline" size="48" color="red-accent-2"></v-icon>
                    </div>
                </div>

                <h3 class="text-h5 font-weight-bold text-white mb-2">¿Eliminar Marca?</h3>

                <p class="text-grey-lighten-1 text-body-1 mb-6">
                    Estás a punto de desactivar la marca <br>
                    <span class="text-red-accent-2 font-weight-black text-h6">{{ itemSeleccionado?.nombre }}</span>.
                    <br><span class="text-caption text-grey-darken-1">Esta acción no se puede deshacer.</span>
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
/* --- ESTILOS COMPARTIDOS (Mismos que Producto) --- */
.bg-deep-slate {
    background-color: #0F172A;
}

/* Glassmorphism Panel */
.glass-panel {
    background: rgba(30, 41, 59, 0.4) !important;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

/* Botón Neón (Variante Morada para Marcas) */
.btn-neon {
    box-shadow: 0 0 10px rgba(216, 180, 254, 0.3);
    /* Morado suave */
    transition: all 0.3s ease;
    text-transform: none;
    letter-spacing: 0.5px;
    font-weight: 600;
}

.btn-neon:hover {
    box-shadow: 0 0 20px rgba(216, 180, 254, 0.5);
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
    background: rgba(192, 132, 252, 0.1);
    /* Morado */
    padding: 10px;
    border-radius: 12px;
    border: 1px solid rgba(192, 132, 252, 0.2);
}

.letter-spacing-1 {
    letter-spacing: 1px;
}

/* --- ESTILOS ESPECÍFICOS DEL MODAL DE ELIMINAR --- */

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