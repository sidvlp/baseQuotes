/* export default defineNuxtRouteMiddleware(() => {
    const user = useSupabaseUser();
    if(!user.value) {
        return navigateTo("/login")
    }
}); */
import { useUserStore } from '~/stores/user';
import { createPinia } from 'pinia';
export default defineNuxtRouteMiddleware((to, from) => {

    const userStore = useUserStore();

    if (userStore.user === null || userStore.user ===  undefined) {
        return navigateTo('/login');
    }
});