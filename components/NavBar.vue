<template>
  <nav class="flex items-center justify-between flex-wrap bg-white py-4 lg:px-12 shadow border-solid border-t-2 border-blue-700">
    <div class="flex justify-between lg:w-auto w-full lg:border-b-0 pl-6 pr-2 border-solid border-b-2 border-gray-300 pb-5 lg:pb-0">
      <div class="flex items-center flex-shrink-0 text-gray-800 mr-16">
        <NuxtLink to="/">
          <span class="font-semibold text-xl tracking-tight">baseQuotes</span>
        </NuxtLink>
      </div>
      <div class="block lg:hidden">
        <button id="nav" class="flex items-center px-3 py-2 border-2 rounded text-blue-700 border-blue-700 hover:text-blue-700 hover:border-blue-700">
          <svg class="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <title>Menu</title>
            <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
          </svg>
        </button>
      </div>
    </div>

    <div class="menu w-full lg:block flex-grow lg:flex lg:items-center lg:w-auto lg:px-3 px-8">
      <div class="text-md font-bold text-blue-700 lg:flex-grow">
        <NuxtLink
          to="/allQuotes"
          :class="['block mt-4 lg:inline-block lg:mt-0 px-4 py-2 rounded mr-2', isActive('/allQuotes') ? 'bg-blue-700 text-white' : 'hover:bg-blue-700 hover:text-white']"
        >
          Zitatesammlung
        </NuxtLink>
        <NuxtLink
          to="/month"
          :class="['block mt-4 lg:inline-block lg:mt-0 px-4 py-2 rounded mr-2', isActive('/month') ? 'bg-blue-700 text-white' : 'hover:bg-blue-700 hover:text-white']"
        >
          Zitat des Monats
        </NuxtLink>
      </div>

      <div class="mt-4 lg:mt-0">
  <button
    @click="navigateToCreateQuote"
    :class="[
      'block text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center',
      route.path === '/createQuote'
        ? 'bg-blue-800'
        : 'bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'
    ]"
  >
    Zitat anlegen
  </button>
</div>


      <div class="relative ml-4">
        <button @click="toggleDropdown" class="flex items-center text-gray-800">
          <img src="../public/img/profile.png" alt="Profile" class="w-8 h-8 rounded-full" />
        </button>
        <div v-if="isDropdownOpen" class="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg">
          <ul class="py-2">
            <li>
              <NuxtLink
                to="/profile"
                :class="['block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white', isActive('/profile') ? 'bg-blue-700 text-white' : '']"
              >
                Mein Profil
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/settings"
                :class="['block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white', isActive('/settings') ? 'bg-blue-700 text-white' : '']"
              >
                Einstellungen
              </NuxtLink>
            </li>
            <li>
              <button @click="logout" class="block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white">
                Abmelden
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <CreateQuote :show="isModalOpen" @close="closeModal" />
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import CreateQuote from '~/components/CreateQuote.vue';
import { useUserStore } from '../stores/user';

const router = useRouter();
const route = useRoute();
const store = useUserStore();



const isModalOpen = ref(false);
const isDropdownOpen = ref(false);

const navigateToCreateQuote = () => {
  router.push('/createQuote');
};

const closeModal = () => {
  isModalOpen.value = false;
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const logout = async () => {
  try {
    
    store.logoutUser();
    router.push('/login');
  } catch (error) {
    console.error('Fehler beim Abmelden:', error);
  }
};

const isActive = (path) => {
  return route.path === path;
};
</script>
