<template>
  <section class="bg-gray-50 dark:bg-gray-900">
    <div class="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" class="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
        <img class="w-8 h-8 mr-2" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg" alt="logo" />
        baseQuotes
      </a>
      <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
        <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
            Sign in to your account
          </h1>
          <form class="space-y-4 md:space-y-6" @submit.prevent="handleSignIn">
            <div>
              <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
              <input
                v-model="email"
                type="email"
                id="email"
                class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="name@company.com"
              />
            </div>
            <div>
              <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
              <input
                v-model="password"
                type="password"
                id="password"
                placeholder="••••••••"
                class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              />
            </div>
            <button
              type="submit"
              class="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
            >
              Sign in
            </button>
            <p v-if="errorMsg" class="text-sm font-light text-red-500">
              {{ errorMsg }}
            </p>
            <p class="text-sm font-light text-gray-500 dark:text-gray-400">
              Don’t have an account yet?
              <a href="#" class="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '~/composables/useAuth'; // Importiere useAuth

const email = ref('');
const password = ref('');
const errorMsg = ref<string | null>(null);
const router = useRouter();

const { signIn, user } = useAuth();

const handleSignIn = async () => {
  errorMsg.value = null; // Reset any previous errors
  try {
    await signIn(email.value, password.value);
    router.push('/'); // Weiterleitung nach erfolgreichem Login
  } catch (error: any) {
    errorMsg.value = error.message || 'An error occurred during login';
  }
};



onMounted(async () => {
  
  console.log("User", user);
});
</script>

<!-- 
  <template>
  <div>
    <h1>Login</h1>
    <button @click="redirectToOkta">Login mit Okta</button>
  </div>
</template>

<script setup>
const redirectToOkta = () => {
  const clientId = '0oalho257cpLkZLvq5d7'; // Deine Okta Client ID
const redirectUri = 'http://localhost:3000/callback'; // Deine Redirect URI
const scope = 'openid profile email address'; // Die gewünschten Scopes
const state = Math.random().toString(36).substring(2); // Zufälliger State-Wert

// Baue die Auth-URL ohne Zeilenumbrüche und mit URL-Encoding
const authUrl = `https://dev-34157517.okta.com/oauth2/v1/authorize?` +
                `client_id=${clientId}&` +
                `redirect_uri=${encodeURIComponent(redirectUri)}&` +
                `scope=${encodeURIComponent(scope)}&` +
                `response_type=code&` +
                `state=${state}`;

console.log('Redirecting to:', authUrl);

  window.location.href = authUrl;
};


</script> -->
<!-- /* https://dev-34157517.okta.com/oauth2/v1/authorize?
client_id=0oalho257cpLkZLvq5d7
&redirect_uri=https://openidconnect.net/callback
&scope=openid profile email address
&response_type=code
&state=9471b0c6ce247af0ff5d2a9bdd8b19f9e77a0067 


</script>  -->