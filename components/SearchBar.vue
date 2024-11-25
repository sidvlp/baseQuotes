<template>
    <div class="max-w-md mx-auto">
      <form class="relative">
        <label
          for="default-search"
          class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
        >
          Search
        </label>
        <div class="relative">
          <!-- Suchfeld -->
          <input
            type="search"
            id="default-search"
            class="block w-full p-4 ps-10 pe-16 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Starte die Suche..."
            required
          />
  
          <!-- Search-Button -->
          <button
            type="submit"
            class="text-white absolute end-10 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Suchen
          </button>
  
          <!-- Filter-Icon -->
          <button
            type="button"
            @click="toggleFilters"
            class="absolute end-2 top-2/4 transform -translate-y-2/4"
          >
            <img
              src="../public/img/filter.png" 
              alt="Filter Icon"
              class="w-5 h-5 cursor-pointer"
            />
          </button>
        </div>
      </form>
  
      <!-- Filter-Menü -->
      <div
        v-if="showFilters"
        class="mt-4 p-4 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
      >
        <div class="mb-4">
          <label for="tags" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Tags
          </label>
          <input
            type="text"
            id="tags"
            placeholder="Enter tags..."
            class="block w-full p-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        <div>
          <label for="date-range" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Zeitraum
          </label>
          <input
            type="date"
            id="date-range"
            class="block w-full p-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  const showFilters = ref(false);
  
  const toggleFilters = () => {
    showFilters.value = !showFilters.value;
  };
  </script>
  
  <style scoped>
  /* Optional: Styling für Filter-Menü und Buttons */
  </style>
  