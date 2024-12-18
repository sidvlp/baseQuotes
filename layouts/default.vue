<template>
    <div>
      <NavBar v-if="!isLoginPage && !isCallback" />
      
      <div>
        <slot />
      </div>
      <Footer v-if="!isLoginPage && !isCallback" />
    </div>
  </template>
  
  <script setup lang="ts">
 const userStore = useUserStore();
const user = computed(() => userStore.user);

 if (!user.value) {
  console.log("Set");
  const userCookie = useCookie('user_data');
  const id = userCookie.value;
  console.log("ID in Default:", id);
  if(id){
    userStore.fetchUser(id)
  }
}
   /*  try {
      const fetchedUser = await $fetch(`/api/users/${id}`);
      userStore.setUser(fetchedUser as User);
    } catch (error) {
      console.error('Fehler beim Laden des Benutzers:', error);
    } */



  const route = useRoute();
  const isLoginPage = ref(route.name === 'login'); 
  const isCallback = ref(route.name === 'callback');
  watch(
    () => route.name, 
    (newRoute) => {
      isLoginPage.value = newRoute === 'login';
      isCallback.value = newRoute === 'callback';
    }
  );


  </script>
  