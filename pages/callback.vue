<template>
    <div>
      <h1>Callback</h1>
      <p v-if="code && state">
        Erfolgreich authentifiziert! Code: {{ code }}<br />
        State: {{ state }}
      </p>
      <p v-else>
        Es wurden keine gültigen Parameter empfangen.
      </p>
    </div>
  </template>
  
  <script setup>
  const route = useRoute();
  
  const code = route.query.code;
  const state = route.query.state;
  
  console.log(this.$route.query.code);
 

  </script>
  

  