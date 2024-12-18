import { useUserStore } from '~/stores/user';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const nuxtApp = useNuxtApp(); 
  const pinia = nuxtApp.$pinia; 
  const userStore = useUserStore(pinia); 

  if (!userStore.user) {
    const userCookie = useCookie('user_data');
    const userId = userCookie.value;
    
    if (userId) {
      try {
        const fetchedUser = await $fetch<User>(`/api/users/${userId}`);
        userStore.setUser(fetchedUser);
        userCookie.value = null;
      } catch (error) {
        console.error('Fehler beim Laden des Benutzers:', error);
        return navigateTo('/login');
      }
    } else {
      return navigateTo('/login');
    }
  }
});
