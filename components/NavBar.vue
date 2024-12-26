<template>
<nav class="bg-white dark:bg-gray-700  justify-between w-full z-20 border-b border-gray-200 dark:border-gray-600">
  <div class="flex items-center w-full p-4">
   
    <NuxtLink to="/" class="flex space-x-3 rtl:space-x-reverse">
      <img src="https://flowbite.com/docs/images/logo.svg" class="h-8" alt="Flowbite Logo">
          <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">baseQuotes</span>
        </NuxtLink>
    <div class="hidden md:flex flex-1 ml-10">
  <ul
    class="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-700 dark:border-gray-700">
    <li>
      <NuxtLink 
        to="/allQuotes"
        class="block py-2 px-3 text-white hover:text-blue-700 active:text-blue-700 md:p-0"
        aria-current="page">
        Zitatesammlung
      </NuxtLink>
    </li>
    <li>
      <NuxtLink 
        to="/month"
        class="block py-2 px-3 text-white hover:text-blue-700 active:text-blue-700 md:p-0"
        aria-current="page">
        Zitat des Monats
      </NuxtLink>
    </li>
  </ul>
</div>


    <!-- Button ganz rechts -->
    <div class="flex space-x-3 rtl:space-x-reverse">
      <button @click="navigateToCreateQuote" type="button"
        class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
        Zitat anlegen
      </button>
      <button data-collapse-toggle="navbar-sticky" type="button"
        class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        aria-controls="navbar-sticky" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M1 1h15M1 7h15M1 13h15" />
        </svg>
      </button>
      <div class="relative ml-4">
        <button @click="toggleDropdown" class="flex items-center text-gray-800">
          <img src="../public/img/profile.png" alt="Profile" class="w-8 h-8 rounded-full" />
        </button>
      <div v-if="isDropdownOpen" class="absolute right-0 mt-2 w-48 z-20 bg-white shadow-lg rounded-lg">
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
                to="/myQuotes"
                :class="['block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white', isActive('/myQuotes') ? 'bg-blue-700 text-white' : '']"
              >
                Meine Zitate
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
  </div>
</nav>



  <!--   <nav class="flex items-center justify-between flex-wrap bg-gray-100 py-4 lg:px-12 shadow border-solid border-t-2 border-blue-700">
    <div class="flex justify-between lg:w-auto w-full lg:border-b-0 pl-6 pr-2 border-solid border-b-2 border-gray-300 pb-5 lg:pb-0">
      <div class="flex items-center text-gray-800 mr-16">
        <NuxtLink to="/">
          <span class="font-semibold text-2xl tracking-tight">baseQuotes</span>
        </NuxtLink>
      </div>
      <div class="block lg:hidden">
        <button id="nav" class="flex items-center px-3 py-2 border-2 rounded text-blue-100 border-blue-700 hover:text-blue-100 hover:border-blue-100">
          <svg class="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <title>Menu</title>
            <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
          </svg>
        </button>
      </div>
    </div>

    <div class="menu w-full lg:block flex-grow lg:flex lg:items-center lg:w-auto lg:px-3 px-8">
      <div class="text-lg font-bold text-black lg:flex-grow">
        <NuxtLink
          to="/allQuotes"
          :class="['block mt-4 lg:inline-block lg:mt-0 px-4 py-2 rounded mr-2', isActive('/allQuotes') ? ' text-blue-300' : 'hover:bg-blue-700 hover:text-white']"
        >
          Zitatesammlung
        </NuxtLink>
        <NuxtLink
          to="/month"
          :class="['block mt-4 lg:inline-block lg:mt-0 px-4 py-2 rounded mr-2', isActive('/month') ? ' text-blue-700 ' : 'hover:bg-blue-700 hover:text-white']"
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
        : 'bg-blue-700 hover:bg-blue-800 shadow focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'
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
  </nav> -->
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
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
