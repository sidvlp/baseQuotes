<template>
    <div>
      <NavBar v-if="!isLoginPage" />
      
      <div>
        <slot />
      </div>
    </div>
  </template>
  
  <script setup>



  
  const route = useRoute();
  const isLoginPage = ref(route.name === 'login'); 
  
  watch(
    () => route.name, 
    (newRoute) => {
      isLoginPage.value = newRoute === 'login';
    }
  );
  </script>
  