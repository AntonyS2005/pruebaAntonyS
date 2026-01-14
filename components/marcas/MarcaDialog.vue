<script setup lang="ts">
import type { Marca } from '~/types/marca'

const props = defineProps<{
    modelValue: boolean
    marcaEditar: Marca | null
}>()

const emit = defineEmits(['update:modelValue', 'guardar'])

const formValido = ref(false)
const formulario = ref<any>(null)

const itemLocal = ref<Partial<Marca>>({
    nombre: '',
    descripcion: ''
})

const titulo = computed(() => props.marcaEditar ? 'Editar Marca' : 'Nueva Marca')

watch(() => props.marcaEditar, (newVal) => {
    if (newVal) {
        itemLocal.value = { ...newVal }
    } else {
        itemLocal.value = { nombre: '', descripcion: '' }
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
    requerido: (v: string) => !!v || 'Este campo es requerido',
    minimo: (v: string) => (v && v.length >= 2) || 'Mínimo 3 caracteres'
}
</script>

<template>
    <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" max-width="500px"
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
                                <v-text-field v-model="itemLocal.nombre" label="Nombre de la Marca"
                                    :rules="[reglas.requerido, reglas.minimo]" variant="outlined"
                                    prepend-inner-icon="mdi-label"></v-text-field>
                            </v-col>
                            <v-col cols="12">
                                <v-textarea v-model="itemLocal.descripcion" label="Descripción" variant="outlined"
                                    rows="3" prepend-inner-icon="mdi-text"></v-textarea>
                            </v-col>
                        </v-row>
                    </v-form>
                </v-container>
            </v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="blue-darken-1" variant="text" @click="cerrar">Cancelar</v-btn>
                <v-btn color="blue-darken-1" variant="elevated" @click="guardar">Guardar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>