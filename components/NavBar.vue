<template>
    <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
 <nav class="bg-white sticky top-0 z-50 dark:bg-gray-600 w-full   border-b border-gray-200 dark:border-gray-600">
  <div class="flex items-center justify-between w-full p-3">
      <NuxtLink 
        to="/" 
        :class="['flex space-x-3 font-crimson rtl:space-x-reverse self-center text-3xl whitespace-nowrap', isActive('/') ? 'text-blue-200' : 'text-white hover:text-blue-200 active:text-blue-200']">
        <img src="https://flowbite.com/docs/images/logo.svg" alt="Flowbite Logo">
        baseQuotes
      </NuxtLink>

      <div class="md:hidden flex ml-auto">
        <button @click="toggleMenu" type="button" class="text-white">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <div class="hidden md:flex flex-1 ml-10">
        <ul class="flex flex-col p-4 md:p-0 mt-6 text-lg border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-600 md:dark:bg-gray-600 dark:border-gray-700">
          <li>
            <NuxtLink 
              to="/allQuotes"
              :class="['block', isActive('/allQuotes') ? 'text-blue-200' : 'text-white hover:text-blue-200 active:text-blue-200']"
              aria-current="page">
              Zitatesammlung
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              to="/month"
              :class="['block', isActive('/month') ? 'text-blue-200' : 'text-white hover:text-blue-200 active:text-blue-200']"
              aria-current="page">
              Zitat des Monats
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="flex rtl:space-x-reverse">
        <button @click="navigateToCreateQuote" type="button"
          :class="['block', 'text-xl', isActive('/createQuote') ? 'text-sm px-4 py-2 text-center rounded-lg text-white bg-blue-900':'text-white bg-blue-c hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg  text-sm px-4 py-2 text-center dark:bg-primaryBlue dark:hover:bg-blue-700 dark:focus:ring-blue-800']">
          Zitat anlegen
        </button>
        <div class="relative ml-4" ref="dropdownRef">
  <button type="menu" @click="toggleDropdown" class="flex items-center text-gray-800">
    <img :src="userStore.user?.profile_image || '../public/img/profile.png'" alt="Profile" class="w-10 h-10 rounded-full" />
  </button>
  <div v-if="isDropdownOpen" class="absolute right-0 mt-2 w-48 z-20 bg-white shadow-lg rounded-lg">
    <ul class="py-2">
      <li>
        <NuxtLink
          to="/profile"
          :class="['block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white', isActive('/profile') ? 'bg-blue-700 text-white' : '']">
          Mein Profil
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          to="/myQuotes"
          :class="['block px-4 py-2 text-gray-800 hover:bg-blue-700 hover:text-white', isActive('/myQuotes') ? 'bg-blue-700 text-white' : '']">
          Meine Zitate
        </NuxtLink>
      </li>
      <li>
      <button
        @click="logout"
        class="block w-full px-4 py-2 text-left text-gray-800 hover:bg-blue-700 hover:text-white">
        Abmelden
      </button>
    </li>


    </ul>
  </div>
</div>

    </div>
      </div>
    

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden flex flex-col space-y-4 mt-4 p-4 bg-gray-50 dark:bg-gray-600">
      <NuxtLink to="/allQuotes" :class="['block', isActive('/allQuotes') ? 'text-blue-200' : 'text-white hover:text-blue-200 active:text-blue-200']">Zitatesammlung</NuxtLink>
      <NuxtLink to="/month" :class="['block', isActive('/month') ? 'text-blue-200' : 'text-white hover:text-blue-200 active:text-blue-200']">Zitat des Monats</NuxtLink>
    </div>
  </nav>
</template>

  
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const isDropdownOpen = ref(false);
const dropdownRef = ref(null);

const navigateToCreateQuote = () => {
  router.push('/createQuote');
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeDropdown = (event) => {
  // Überprüfen, ob der Klick außerhalb des Dropdowns war
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isDropdownOpen.value = false;
  }
};

const logout = async () => {
  console.log('Logout Navbar');
  try {
    userStore.logoutUser();
    router.push('/login');
  } catch (error) {
    console.error('Fehler beim Abmelden:', error);
  }
};

const isActive = (path) => {
  return route.path === path;
};

// Event Listener beim Mounten hinzufügen und entfernen
onMounted(() => {
  document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown);
});
</script>
