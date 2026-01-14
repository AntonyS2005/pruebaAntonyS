<script setup lang="ts">
import { ref, computed, watch } from 'vue'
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
    minimo: (v: string) => (v && v.length >= 2) || 'Mínimo 2 caracteres'
}
</script>

<template>
    <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" max-width="500px"
        transition="dialog-bottom-transition" persistent>
        <v-card class="glass-dialog rounded-xl">

            <div class="d-flex align-center px-6 pt-6 pb-2">
                <div class="glow-icon me-4">
                    <v-icon :icon="props.marcaEditar ? 'mdi-pencil' : 'mdi-plus'" color="purple-accent-2"></v-icon>
                </div>
                <div>
                    <span class="text-h5 font-weight-bold text-white">{{ titulo }}</span>
                    <div class="text-caption text-grey-lighten-1">Ingrese los detalles de la marca</div>
                </div>
            </div>

            <v-card-text class="pt-4">
                <v-form ref="formulario" v-model="formValido" @submit.prevent="guardar">
                    <v-row dense>
                        <v-col cols="12">
                            <v-text-field v-model="itemLocal.nombre" label="Nombre de la Marca"
                                :rules="[reglas.requerido, reglas.minimo]" variant="outlined" bg-color="rgba(0,0,0,0.2)"
                                color="purple-accent-2" base-color="grey-lighten-1"
                                prepend-inner-icon="mdi-label-outline" class="rounded-input mb-2"></v-text-field>
                        </v-col>

                        <v-col cols="12">
                            <v-textarea v-model="itemLocal.descripcion" label="Descripción (Opcional)"
                                variant="outlined" bg-color="rgba(0,0,0,0.2)" color="purple-accent-2"
                                base-color="grey-lighten-1" rows="3" prepend-inner-icon="mdi-text-box-outline"
                                class="rounded-input"></v-textarea>
                        </v-col>
                    </v-row>
                </v-form>
            </v-card-text>

            <v-divider class="border-opacity-25"></v-divider>

            <v-card-actions class="pa-4">
                <v-spacer></v-spacer>
                <v-btn color="grey-lighten-1" variant="text" class="text-none font-weight-medium" @click="cerrar">
                    Cancelar
                </v-btn>
                <v-btn color="purple-accent-3" variant="flat" class="btn-neon text-none px-6" rounded="lg"
                    @click="guardar">
                    {{ props.marcaEditar ? 'Actualizar' : 'Guardar' }}
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>
.glass-dialog {
    background: #1e293b !important;
    /* Slate oscuro sólido para que no se vea el fondo de la tabla detrás */
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.glow-icon {
    background: rgba(192, 132, 252, 0.1);
    padding: 12px;
    border-radius: 12px;
    border: 1px solid rgba(192, 132, 252, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-neon {
    box-shadow: 0 0 15px rgba(216, 180, 254, 0.25);
    letter-spacing: 0.5px;
    font-weight: 700;
}

/* Ajustes finos a los inputs */
.rounded-input :deep(.v-field__outline__start) {
    border-radius: 12px 0 0 12px !important;
}

.rounded-input :deep(.v-field__outline__end) {
    border-radius: 0 12px 12px 0 !important;
}
</style>