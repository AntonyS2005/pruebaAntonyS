<script setup lang="ts">
import type { Producto } from '~/types/producto'
import { useMarcaStore } from '~/stores/marca' // Necesitamos las marcas para el select

// Props y Emits
const props = defineProps<{
    modelValue: boolean
    productoEditar: Producto | null
}>()

const emit = defineEmits(['update:modelValue', 'guardar'])

// Acceso al Store de Marcas (para llenar el listado)
const marcaStore = useMarcaStore()

// Cargamos las marcas al montar el componente (por si no están cargadas)
onMounted(async () => {
    if (marcaStore.marcas.length === 0) {
        await marcaStore.fetchMarcas()
    }
})

// Estado del formulario
const formValido = ref(false)
const formulario = ref<any>(null)

// Datos locales
const itemLocal = ref<Partial<Producto>>({
    nombre: '',
    descripcion: '',
    idMarca: undefined,
    costo: 0,
    stock: 0
})

const titulo = computed(() => props.productoEditar ? 'Editar Producto' : 'Nuevo Producto')

// Watcher para llenar datos al editar
watch(() => props.productoEditar, (newVal) => {
    if (newVal) {
        itemLocal.value = { ...newVal }
    } else {
        itemLocal.value = { nombre: '', descripcion: '', costo: 0, stock: 0, idMarca: undefined }
    }
}, { immediate: true })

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

const reglas = {
    requerido: (v: any) => !!v || 'Requerido',
    minimo: (v: string) => (v && v.length >= 2) || 'Mínimo 2 letras',
    numero: (v: any) => (!isNaN(Number(v)) && Number(v) >= 0) || 'Debe ser un número positivo'
}
</script>

<template>
    <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" max-width="600px"
        persistent>
        <v-card>
            <v-card-title class="bg-primary text-white">
                <span class="text-h5">{{ titulo }}</span>
            </v-card-title>

            <v-card-text>
                <v-container>
                    <v-form ref="formulario" v-model="formValido" @submit.prevent="guardar">
                        <v-row>
                            <v-col cols="12">
                                <v-autocomplete v-model="itemLocal.idMarca" :items="marcaStore.marcas"
                                    item-title="nombre" item-value="idMarca" label="Seleccionar Marca"
                                    placeholder="Escribe para buscar..." prepend-inner-icon="mdi-domain"
                                    variant="outlined" :rules="[reglas.requerido]" clearable></v-autocomplete>
                            </v-col>

                            <v-col cols="12">
                                <v-text-field v-model="itemLocal.nombre" label="Nombre del Producto"
                                    :rules="[reglas.requerido, reglas.minimo]" variant="outlined"
                                    prepend-inner-icon="mdi-tag"></v-text-field>
                            </v-col>

                            <v-col cols="12">
                                <v-textarea v-model="itemLocal.descripcion" label="Descripción" variant="outlined"
                                    rows="2" prepend-inner-icon="mdi-text"></v-textarea>
                            </v-col>

                            <v-col cols="6">
                                <v-text-field v-model.number="itemLocal.costo" label="Costo" type="number" prefix="Q"
                                    :rules="[reglas.requerido, reglas.numero]" variant="outlined"></v-text-field>
                            </v-col>

                            <v-col cols="6">
                                <v-text-field v-model.number="itemLocal.stock" label="Stock (Existencia)" type="number"
                                    :rules="[reglas.requerido, reglas.numero]" variant="outlined"></v-text-field>
                            </v-col>
                        </v-row>
                    </v-form>
                </v-container>
            </v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="grey-darken-1" variant="text" @click="cerrar">Cancelar</v-btn>
                <v-btn color="blue-darken-1" variant="elevated" @click="guardar">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>