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
  // Zugriff auf die Query-Parameter
  const route = useRoute();
  
  const code = route.query.code;
  const state = route.query.state;
  
 
  if (code && state) {

    fetchAccessToken(code, state);
  }
  </script>
  
  <style scoped>
  /* Hier kannst du optional dein Styling hinzufügen */
  h1 {
    color: green;
  }
  </style>
  