<template>
  <div>
    <NavBar />
  </div>

  <div class="container mx-auto p-4 text-center">
    <h1 class="text-3xl font-bold mb-4">Zitatesammlung</h1>
    <button @click="openModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      Neues Zitat hinzufügen
    </button>

    <div v-if="isModalOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div class="modal bg-white p-6 rounded shadow-lg w-full max-w-sm mx-4">
        <h2 class="text-xl font-bold mb-4">Neues Zitat hinzufügen</h2>
        <textarea
          v-model="newQuote"
          placeholder="Zitat eingeben..."
          class="w-full border p-2 rounded mb-4"
        ></textarea>
        <div class="flex justify-end space-x-2">
          <button @click="submitQuote" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Hinzufügen</button>
          <button @click="closeModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Abbrechen</button>
        </div>
      </div>
    </div>

    <ul class="space-y-4 mt-6">
      <li v-for="quote in quotes" :key="quote.id" class="p-4 bg-gray-100 rounded-lg shadow">
        <div class="flex justify-between items-center p-4">
          <span class="text-lg">{{ quote.quote }}</span>
          <div class="flex space-x-4">
            <button>
              <img @click="deleteQuote(quote.id)" src="./public/img/delete.png" alt="delete" class="h-6 w-6" />
            </button>

            <button @click="likeQuote(quote.id)">
              <img src="./public/img/like.png" alt="like" class="h-6 w-6" />
              <span>{{ quote.likes }}</span>
            </button>

            <button @click="selectQuote(quote)" class="text-blue-500 hover:text-blue-700 flex items-center">
              <img src="./public/img/comment.png" alt="comment" class="h-6 w-6" />
            </button>
          </div>
        </div>

        <div v-if="quote.showComments" class="mt-2">
          <ul class="space-y-2">
            <li v-for="comment in commentContents.get(quote.id) || []" class="border p-2 rounded bg-gray-50">
              {{ comment.content }}
            </li>
          </ul>

          <div class="mt-4">
            <textarea v-model="newComment[quote.id]" placeholder="Kommentar hinzufügen..." class="w-full border p-2 rounded mb-2"></textarea>
            <button @click="submitComment(quote.id)" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Kommentar hinzufügen</button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>


<script setup lang="ts">
import { ref, onMounted } from 'vue';


const quotesStore = useQuotesStore();
const quotes = quotesStore.quotes; 
const comments = quotesStore.comments;


const isModalOpen = ref(false);
const newQuote = ref('');
const commentContents = ref<Map<number, Comment[]>>(new Map()); 
const newComment = ref<Record<number, string>>({});


const loadComments = async (quote: Quote) => {
  try {
    const response = await $fetch<CommentRespone>(`/api/comments/${quote.id}`, { 
      method: 'GET' 
    });
    console.log('Kommentare', response);
    

    commentContents.value.set(quote.id, response.result);
    console.log("Inhalt der Kommentare für Zitat ID:", quote.id, response.result);
   
  } catch (error) {
    console.error('Fehler beim Abrufen der Kommentare:', error);
  }
};


const selectQuote = (quote: Quote) => {
  quote.showComments = !quote.showComments;
  if (quote.showComments && !commentContents.value.has(quote.id)) {
    loadComments(quote); 
  }
};


async function submitQuote() {
  if (newQuote.value.trim() !== '') {
    const quote: Quote = {
            created_at: new Date().toISOString(), // Erstelle einen Zeitstempel
            id: Date.now(), // Beispiel-ID, die du nach Bedarf generieren kannst
            likes: 0, // Initialwert für likes
            quote: newQuote.value, 
            showComments: false, // oder true, je nach Bedarf
            slack_id: null
        };
        console.log("Zitat nach erstelleung:", quote);
    try {
      await $fetch('/api/quotes/', {
        method: 'POST',
        body: quote
      });
      closeModal();
    } catch (error) {
      console.error('Fehler beim Hinzufügen des Zitats:', error);
    }
  }
}

async function submitComment(quoteId: number) {
  const comment = newComment.value[quoteId]?.trim();

  console.log('Neuer Kommentar:', comment);
  if (comment) {
    try {
      await $fetch(`/api/comments/${quoteId}`, {
        method: 'POST',
        body: { comment: comment }
      });

      newComment.value[quoteId] = '';
    } catch (error) {
      console.error('Fehler beim Hinzufügen des Kommentars:', error);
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
  try {
    await $fetch(`/api/quotes/${id}`, { 
      method: 'PUT'
    });
  } catch (error) {
    console.error('Fehler beim Liken des Zitats:', error);
  }
}

async function deleteQuote(id: number) {
  try {
    await $fetch(`/api/quotes/${id}`, {
      method: 'DELETE' 
    });
  } catch (error) {
    console.error('Fehler beim Löschen des Zitats:', error);
  }
}



onMounted(() => {
  quotesStore.loadQuotes();
  quotesStore.loadComments();
  quotesStore.subscribeToComments();
  quotesStore.subscribeToQuotes(); 
});
</script>
