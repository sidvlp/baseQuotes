<template>
    <div class="w-full max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-6">
      <!-- Profilbild und Name -->
      <div class="flex items-center">
        <img
          class="w-16 h-16 rounded-full shadow-lg mr-4"
          src="../public/img/profile.png"
          alt="Profile"
        />
        <div>
          <h5 class="text-xl font-medium text-gray-900 dark:text-white">
            Bonnie Green
          </h5>
          <span class="text-sm text-gray-500 dark:text-gray-400">
            Visual Designer
          </span>
        </div>
      </div>
  
      <!-- Datum und Uhrzeit -->
      <div class="mt-4 text-gray-500 dark:text-gray-400">
        <p>21. November 2024 - 12:34 Uhr</p>
      </div>
  
      <!-- Bereich für gefetchten Text -->
      <div
        class="mt-4 p-4 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      >
        <p>{{ fetchedText }}</p>
      </div>
  
      <!-- Buttons mit Anzahl der Likes und Kommentare -->
      <div class="flex mt-4">
        <button
          @click="incrementLikes"
          class="flex-1 px-4 py-2 text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Like ({{ likes }})
        </button>
        <button
          @click="incrementComments"
          class="flex-1 ml-2 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
        >
          Kommentar ({{ comments }})
        </button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  
  // Gefetchter Text
  const fetchedText = ref('');
  // Anzahl der Likes und Kommentare
  const likes = ref(0);
  const comments = ref(0);
  
  // Beispiel für das Abrufen von Daten
  onMounted(async () => {
    try {
      // Beispiel-API-Aufruf
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      const data = await response.json();
  
      // Setze gefetchten Text
      fetchedText.value = data.body || 'Kein Text verfügbar.';
      // Setze Likes und Kommentare (mit Defaultwert 0)
      likes.value = data.likes || 0; // Ersetze 'data.likes' mit deinem API-Feld
      comments.value = data.comments || 0; // Ersetze 'data.comments' mit deinem API-Feld
    } catch (error) {
      fetchedText.value = 'Fehler beim Laden des Textes.';
    }
  });
  
  // Funktion zum Erhöhen der Likes
  const incrementLikes = () => {
    likes.value++;
  };
  
  // Funktion zum Erhöhen der Kommentare
  const incrementComments = () => {
    comments.value++;
  };
  </script>
  
  <style scoped>
  /* Optional: Passe den Stil bei Bedarf weiter an */
  </style>
  