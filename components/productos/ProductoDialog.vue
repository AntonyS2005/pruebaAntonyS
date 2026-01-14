<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import type { Producto } from '~/types/producto'
import { useMarcaStore } from '~/stores/marca'

// --- 1. Configuración ---
const props = defineProps<{
    modelValue: boolean
    productoEditar: Producto | null
}>()

const emit = defineEmits(['update:modelValue', 'guardar'])

const marcaStore = useMarcaStore()

// --- 2. Carga de Datos Auxiliares ---
onMounted(async () => {
    if (marcaStore.marcas.length === 0) {
        await marcaStore.fetchMarcas()
    }
})

// --- 3. Estado del Formulario ---
const formValido = ref(false)
const formulario = ref<any>(null)

const itemLocal = ref<Partial<Producto>>({
    nombre: '',
    descripcion: '',
    idMarca: undefined,
    costo: 0,
    stock: 0
})

const titulo = computed(() => props.productoEditar ? 'Editar Producto' : 'Nuevo Producto')

// --- 4. Watcher para cargar datos al abrir ---
watch(() => props.productoEditar, (newVal) => {
    if (newVal) {
        itemLocal.value = { ...newVal }
    } else {
        // Reset para nuevo registro
        itemLocal.value = { nombre: '', descripcion: '', costo: 0, stock: 0, idMarca: undefined }
    }
}, { immediate: true })

// --- 5. Funciones ---
const cerrar = () => {
    emit('update:modelValue', false)
    formulario.value?.resetValidation()
}

const guardar = async () => {
    const { valid } = await formulario.value.validate()
    if (valid) {
        emit('guardar', itemLocal.value)
        cerrar()
    }
}

// --- 6. Reglas de Validación ---
const reglas = {
    requerido: (v: any) => !!v || 'Requerido',
    minimo: (v: string) => (v && v.length >= 2) || 'Mínimo 2 caracteres',
    numero: (v: any) => (!isNaN(Number(v)) && Number(v) >= 0) || 'Debe ser positivo'
}
</script>

<template>
    <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" max-width="600px"
        transition="dialog-bottom-transition" persistent>
        <v-card class="glass-dialog rounded-xl border-thin">

            <div class="d-flex align-center px-6 pt-6 pb-2">
                <div class="glow-icon me-4">
                    <v-icon :icon="props.productoEditar ? 'mdi-package-variant' : 'mdi-package-variant-plus'"
                        color="cyan-accent-3"></v-icon>
                </div>
                <div>
                    <span class="text-h5 font-weight-bold text-white">{{ titulo }}</span>
                    <div class="text-caption text-grey-lighten-1">Ingrese los detalles del inventario</div>
                </div>
            </div>

            <v-card-text class="pt-4">
                <v-form ref="formulario" v-model="formValido" @submit.prevent="guardar">
                    <v-row dense>

                        <v-col cols="12">
                            <v-autocomplete v-model="itemLocal.idMarca" :items="marcaStore.marcas" item-title="nombre"
                                item-value="idMarca" label="Marca / Fabricante" placeholder="Escribe para buscar..."
                                prepend-inner-icon="mdi-domain" :rules="[reglas.requerido]" variant="outlined"
                                bg-color="rgba(0,0,0,0.2)" color="cyan-accent-3" base-color="grey-lighten-1"
                                class="rounded-input" clearable></v-autocomplete>
                        </v-col>

                        <v-col cols="12">
                            <v-text-field v-model="itemLocal.nombre" label="Nombre del Producto"
                                :rules="[reglas.requerido, reglas.minimo]" variant="outlined" bg-color="rgba(0,0,0,0.2)"
                                color="cyan-accent-3" base-color="grey-lighten-1"
                                prepend-inner-icon="mdi-tag-text-outline" class="rounded-input"></v-text-field>
                        </v-col>

                        <v-col cols="12">
                            <v-textarea v-model="itemLocal.descripcion" label="Descripción" variant="outlined"
                                bg-color="rgba(0,0,0,0.2)" color="cyan-accent-3" base-color="grey-lighten-1" rows="2"
                                prepend-inner-icon="mdi-text-short" class="rounded-input"></v-textarea>
                        </v-col>

                        <v-col cols="12" sm="6">
                            <v-text-field v-model.number="itemLocal.costo" label="Costo" type="number" prefix="Q"
                                :rules="[reglas.requerido, reglas.numero]" variant="outlined" bg-color="rgba(0,0,0,0.2)"
                                color="cyan-accent-3" base-color="grey-lighten-1" class="rounded-input"></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="6">
                            <v-text-field v-model.number="itemLocal.stock" label="Stock (Existencia)" type="number"
                                :rules="[reglas.requerido, reglas.numero]" variant="outlined" bg-color="rgba(0,0,0,0.2)"
                                color="cyan-accent-3" base-color="grey-lighten-1"
                                prepend-inner-icon="mdi-package-variant-closed" class="rounded-input"></v-text-field>
                        </v-col>

                    </v-row>
                </v-form>
            </v-card-text>

            <v-divider class="border-opacity-25 mb-2"></v-divider>

            <v-card-actions class="pa-4">
                <v-spacer></v-spacer>
                <v-btn color="grey-lighten-1" variant="text" class="text-none font-weight-medium" @click="cerrar">
                    Cancelar
                </v-btn>
                <v-btn color="cyan-accent-3" variant="flat" class="btn-neon text-none px-6 text-black" rounded="lg"
                    @click="guardar">
                    {{ props.productoEditar ? 'Actualizar' : 'Guardar' }}
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>
/* Fondo oscuro solido para el modal */
.glass-dialog {
    background: #1e293b !important;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

/* Icono con resplandor cyan */
.glow-icon {
    background: rgba(34, 211, 238, 0.1);
    padding: 12px;
    border-radius: 12px;
    border: 1px solid rgba(34, 211, 238, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Botón con efecto neón */
.btn-neon {
    box-shadow: 0 0 15px rgba(34, 211, 238, 0.25);
    letter-spacing: 0.5px;
    font-weight: 700;
}

/* Estilizar bordes de inputs de Vuetify */
.rounded-input :deep(.v-field__outline__start) {
    border-radius: 12px 0 0 12px !important;
}

.rounded-input :deep(.v-field__outline__end) {
    border-radius: 0 12px 12px 0 !important;
}
</style>