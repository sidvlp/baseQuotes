import { useUserStore } from '~/stores/user';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const nuxtApp = useNuxtApp(); 
  const pinia = nuxtApp.$pinia; 
  const userStore = useUserStore(pinia); 

  if (!userStore.user) {
    const userCookie = useCookie('user_data');
    const userId = userCookie.value;
    const atCookie = useCookie('at');
    const accessToken = atCookie.value;
    if (userId && accessToken) {
      try {
        const fetchedUser = await $fetch<User>(`/api/users/${userId}`);
        userStore.setUser(fetchedUser);
        userCookie.value = null;
        userStore.setAT(accessToken);
        atCookie.value = null;
        return
      } catch (error) {
        console.error('Fehler beim Laden des Benutzers:', error);
      }
      
    } 
      return navigateTo('/login');
    
  }
});
