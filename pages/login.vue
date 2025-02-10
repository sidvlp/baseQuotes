<template>
  <div class="flex items-center justify-center min-h-screen bg-white">
    <div class="bg-gray-50 p-8 rounded-lg shadow-lg w-full max-w-md flex flex-col items-center justify-center">
      <h1 class="text-2xl font-bold text-center text-gray-800 mb-4">Willkommen bei baseQuotes</h1>
      <button @click="redirectToOkta"
        class="w-64 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400">
        Login
      </button>
    </div>
  </div>
</template>

<script setup>
const redirectToOkta = () => {
  const redirectUri = 'http://localhost:3000/api/auth/callback';
  const scope = 'openid email address profile';
  const state = Math.random().toString(36).substring(2);
  const authUrl = `https://noz-mhn.okta.com/oauth2/v1/authorize?` +
    `client_id=0oaj6jsxyw0Nl8PSY417&` +
    `redirect_uri=${redirectUri}&` +
    `scope=${scope}&` +
    `response_type=code&` +
    `state=${state}&` +
    'prompt=login';

  window.location.href = authUrl;
};

</script>
