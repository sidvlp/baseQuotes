<template>
    <div>
      <NavBar v-if="!isLoginPage && !isCallback" />
      
      <div>
        <slot />
      </div>
      <Footer v-if="!isLoginPage && !isCallback" />
    </div>
  </template>
  
  <script setup>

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
  