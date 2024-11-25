<template>
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
    <div class="mb-6 flex justify-center">
      <SearchBar class="w-full" />
    </div>

    <div class="flex  justify-center items-start">
      <div class="space-y-4 max-w-screen-md w-full ">
        <div
          v-for="quote in quotes"
          :key="quote.id"
          class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-6"
     
          >
          <div class="flex items-center">
            <img
              class="w-16 h-16 rounded-full shadow-lg mr-4"
              src="../public/img/profile.png"
              alt="Profile"
            />
            <div>
              <h5 class="text-xl font-medium text-gray-900 dark:text-white">
                {{ quote.author || 'Name Placeholder' }}
              </h5>
              <span class="text-sm text-gray-500 dark:text-gray-400">
  {{ new Date(quote.created_at).toLocaleString('de-DE', {
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit'
  }) }}
</span>
            </div>
          </div>

          <div
            class="mt-4 p-4 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <p>{{ quote.quote }}</p>
          </div>

          <div class="flex mt-4">
            <button
              @click="likeQuote(quote.id)"
              class="flex-1 px-4 py-2 text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Like ({{ quote.likes || 0 }})
            </button>
            <button @click="selectQuote(quote)"
              class="flex-1 ml-2 px-4 py-2 text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Kommentare ({{ 0 }})
            </button>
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
        </div>
      </div>
      
    </div>
    
  </div>
</template>

<script setup lang="ts">
const quotesStore = useQuotesStore();
const quotes = quotesStore.quotes;
const newQuote = ref('');
  const commentContents = ref<Map<number, Comment[]>>(new Map()); 
  const newComment = ref<Record<number, string>>({});



  
async function likeQuote(quoteId: number) {
  console.log("Geliktes Zitat", quoteId);
    try {
      await $fetch('/api/quotes/', { 
        method: 'PUT',
        body: { quoteId: quoteId}
      });
   //   quotesStore.loadQuotes();
    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
  }

  const selectQuote = (quote: Quote) => {
    quote.showComments = !quote.showComments;
    if (quote.showComments && !commentContents.value.has(quote.id)) {
      loadComments(quote); 
    }
  };

  const loadComments = async (quote: Quote) => {
    try {
      const response = await $fetch<CommentRespone>(`/api/comments/${quote.id}`, { 
        method: 'GET' 
      });
      console.log('Kommentare', response);
      
  
      commentContents.value.set(quote.id, response.result);
      console.log("Inhalt der Kommentare für Zitat ID:", quote.id, response.result);
 //     quote.commentCount = response.result.length;
    } catch (error) {
      console.error('Fehler beim Abrufen der Kommentare:', error);
    }
  };

  async function submitComment(quoteId: number) {
    const comment = newComment.value[quoteId]?.trim();
  
    console.log('Neuer Kommentar:', comment);
    if (comment) {
      try {
        await $fetch('/api/comments/', {
          method: 'POST',
          body: { comment: comment, quoteId : quoteId }
        });
  
        newComment.value[quoteId] = '';
      } catch (error) {
        console.error('Fehler beim Hinzufügen des Kommentars:', error);
      }
    }
  }

onMounted(() => {
  quotesStore.loadQuotes();
  quotesStore.subscribeToQuotes();
});
</script>
