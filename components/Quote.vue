<template>
    <div class="w-full max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-6">
      <!-- Profilbild und Platzhalter für Name und Datum -->
      <div class="flex items-center">
        <img
          class="w-16 h-16 rounded-full shadow-lg mr-4"
          src="../public/img/profile.png"
          alt="Profile"
        />
        <div>
          <h5 class="text-xl font-medium text-gray-900 dark:text-white">
            {{ author || 'Name Placeholder' }}
          </h5>
          <span class="text-sm text-gray-500 dark:text-gray-400">
            {{ createdAt || 'Datum Placeholder' }}
          </span>
        </div>
      </div>
  
      <!-- Bereich für Zitattext -->
      <div
        class="mt-4 p-4 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      >
        <p>{{ content || 'Text Placeholder: Dies ist ein Beispieltext.' }}</p>
      </div>
  
      <!-- Buttons mit Anzahl der Likes und Kommentare -->
      <div class="flex mt-4">
        <button
          @click="likeQuote"
          class="flex-1 px-4 py-2 text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Like ({{ likes || 0 }})
        </button>
        <button
          class="flex-1 ml-2 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
        >
          Kommentar ({{ comments || 0 }})
        </button>
      </div>
    </div>
  </template>
  
  <script setup>
  const props = defineProps({
    content: String,
    author: String,
    createdAt: String,
    likes: Number,
    comments: Number,
  });
  
  const likeQuote = () => {
    console.log('Like button clicked');
  };
  </script>
  
  <style scoped>
  /* Optional: Passe den Stil bei Bedarf weiter an */
  </style>
  