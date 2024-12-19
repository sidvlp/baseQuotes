<template>
    <div>
      <NavBar v-if="!isLoginPage" />
      
      <div>
        <slot />
      </div>
      <Footer v-if="!isLoginPage" />
    </div>
  </template>
  
  <script setup lang="ts">
/*  const userStore = useUserStore();
const user = computed(() => userStore.user);

 if (!user.value) {
  console.log("Set");
  const userCookie = useCookie('user_data');
  const id = userCookie.value;
  console.log("ID in Default:", id);
  if(id){
    userStore.fetchUser(id)
  }
} */

  const route = useRoute();
  const isLoginPage = ref(route.name === 'login'); 
  
  watch(
    () => route.name, 
    (newRoute) => {
      isLoginPage.value = newRoute === 'login';
      
    }
  );


  </script>
  