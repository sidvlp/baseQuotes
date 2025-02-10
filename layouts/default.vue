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


  const route = useRoute();
  const isLoginPage = ref(route.name === 'login'); 
  
  watch(
    () => route.name, 
    (newRoute) => {
      isLoginPage.value = newRoute === 'login';
      
    }
  );


  </script>
  