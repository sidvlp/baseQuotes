<template>
  <div class="flex justify-center items-start mt-6">
    <div class="space-y-4 max-w-screen-md w-full">
      <div
        class="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-6"
      >
        <div class="flex items-center">
          <img
            class="w-16 h-16 rounded-full shadow-lg mr-4"
            src="../public/img/profile.png"
            alt="Profile"
          />
          <div>
            <h5 class="text-xl font-medium text-gray-900 dark:text-white">
            {{ `${quote.users.vorname} ${quote.users.nachname}` }}
            </h5>
            <span class="text-sm text-gray-500 dark:text-gray-400">
              {{ new Date(quote.created_at).toLocaleString('de-DE', {
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }) }}
            </span>

          </div>
        </div>

      

        <div class="mt-4 p-4 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <p>{{ quote.quote }}</p>
          </div>

          <div v-if="quote.tags && quote.tags.length" class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="tag in quote.tags"
              
              :key="tag"
              class="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300"
            >
            
              {{ tag }}
            </span>
          </div>

      
      
        <div class="flex mt-4">
          <button
            @click="incrementLikes"
            class="w-32 px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 flex items-center justify-center"
          >
            <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
            <span class="text-white">{{ quote?.likes }}</span>
          </button>
          <button
            @click="incrementComments"
            class="ml-2 w-32 px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 flex items-center justify-center"
          >
            <img src="../public/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
            <span class="text-white">{{ quote.comments.length }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
  
  <script setup lang="ts">
const {quote} = defineProps(['quote']);
  console.log("Q:", quote);
  // Gefetchter Text
  const fetchedText = ref('');
  // Anzahl der Likes und Kommentare
  const likes = ref(0);
  const comments = ref(0);
  
 /*  onMounted(() => {
  console.log("Zitat:", props.quote?.users);
  console.log("Benutzer:", );
  //const {vorname } = props.quote
}); */


  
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
  