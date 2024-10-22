<template>
  <div>
    <NavBar />
    
  </div>
  <div class="container  mx-auto p-4">
    <h1 class="text-3xl font-bold mb-4">Zitatesammlung</h1>
    <button @click="openModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Neues Zitat hinzufügen</button>
    
    <div v-if="isModalOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div class="modal bg-white p-6 rounded shadow-lg w-full max-w-d">
        <h2 class="text-xl font-bold mb-4">Neues Zitat hinzufügen</h2>
        <textarea v-model="newQuote" placeholder="Zitat eingeben..." class="w-full border p-2 rounded mb-4"></textarea>
        <div class="flex justify-end space-x-2">
          <button @click="submitQuote" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Hinzufügen</button>
          <button @click="closeModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Abbrechen</button>
        </div>
        
      </div>
    </div>

    <ul class="space-y-4 mt-6">
      <li v-for="quote in quotes" :key="quote.id" class="p-4 bg-gray-100 rounded-lg flex justify-between items-center shadow">
      <span class="text-lg">
        {{ quote.quote }}
      </span>
      <div class="flex space-x-4">
        <button>
          <img @click="deleteQuote(quote.id)" src="./public/img/delete.png" alt="comment" class="h-6 w-6"/>
        </button>
        <button>
          <img @click="likeQuote(quote.id)" src="./public/img/like.png" alt="comment" class="h-6 w-6"/>
        </button>
        <button class="text-blue-500 hover:text-blue-700 flex items-center">
          <img src="./public/img/comment.png" alt="comment" class="h-6 w-6"/>
        </button>
      </div>
      </li>
      
    </ul>
  </div>
</template>

<script setup lang="ts">

const quotesStore = useQuotesStore();
const quotes = quotesStore.quotes; 
const isModalOpen = ref(false);
const newQuote = ref('');



async function submitQuote() {
  if (newQuote.value.trim() !== '') {
    try {
      await $fetch('/api/quotes/quote', {
        method: 'POST',
        body: { quote: newQuote.value }
      });
      closeModal();
    } catch (error) {
      console.error('Fehler beim Hinzufügen des Zitats:', error);
    }
  }
}

const openModal = () => {
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  newQuote.value = '';
};

async function likeQuote(id: number) {
  
}

async function deleteQuote(id: number) {
  try {
    await $fetch('/api/quotes/quote', {
      method: 'DELETE',
      body: { deleteId: id } 
    });
  } catch (error) {
    console.error('Fehler beim Löschen des Zitats:', error);
  }
}


onMounted(() => {
  quotesStore.loadQuotes();
  quotesStore.subscribeToQuotes(); 
});
</script>
