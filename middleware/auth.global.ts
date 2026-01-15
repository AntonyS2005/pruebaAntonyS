import { useAuthStore } from "~/stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore();

  if (!authStore.isLoggedIn && to.path !== "/login") {
    return navigateTo("/login");
  }

  if (authStore.isLoggedIn && to.path === "/login") {
    return navigateTo("/index");
  }
});
