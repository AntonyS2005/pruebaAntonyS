<script setup lang="ts">
const drawer = ref(true)

const items = [
    { title: 'Inicio', icon: 'mdi-home', to: '/' },
    { title: 'Gestión de Marcas', icon: 'mdi-domain', to: '/marcas' },
    { title: 'Gestión de Productos', icon: 'mdi-package-variant', to: '/productos' },
]
</script>

<template>
    <v-app>
        <v-app-bar color="primary" elevation="2">
            <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
            <v-app-bar-title>Sistema de Inventario</v-app-bar-title>
        </v-app-bar>

        <v-navigation-drawer v-model="drawer">
            <v-list>
                <v-list-subheader>Menú Principal</v-list-subheader>

                <v-list-item v-for="(item, i) in items" :key="i" :value="item" :to="item.to" color="primary"
                    rounded="e-xl">
                    <template v-slot:prepend>
                        <v-icon :icon="item.icon"></v-icon>
                    </template>
                    <v-list-item-title>{{ item.title }}</v-list-item-title>
                </v-list-item>
            </v-list>
        </v-navigation-drawer>

        <v-main>
            <v-container fluid>
                <slot />
            </v-container>
        </v-main>
    </v-app>
</template>