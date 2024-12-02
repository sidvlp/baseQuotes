<template>
    <div class="min-h-screen dark:bg-gray-900 p-6">
      <div class=" mx-auto space-y-4 max-w-screen-md w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-6" >
        <h2 class="text-xl font-bold mb-4 dark:text-white">Neues Zitat anlegen</h2>
  
        <form @submit.prevent="handleSubmit">
          <div>
            <textarea
              v-model="quoteText"
              placeholder="Zitat hier eingeben"
              class="w-full border rounded p-2 mb-4"
            ></textarea>
          </div>
  
          <div class="mb-4">
            <h3 class="font-semibold mb-2 dark:text-white">Beteiligte Personen angeben:</h3>
            <button 
              type="button" 
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
              Hinzufügen
            </button>
          </div>
  
          <div class="mb-4">
            <h3 class="font-semibold mb-2 dark:text-white">Tags:</h3>
            <div class="flex flex-wrap gap-2 mb-2">
              <span
                v-for="tag in selectedTags"
                :key="tag"
                class="bg-blue-500 text-white px-3 py-1 rounded text-sm"
              >
                {{ tag }}
                <button 
                @click="removeTag(tag)" 
                class="ml-2 text-white hover:text-red-400"
              >
                &times;
              </button>
              </span>
           
            </div>
            <button 
              type="button" 
              @click="openTagModal" 
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
              Hinzufügen
            </button>
          </div>
  
          <div class="flex justify-end">
            <button 
              type="button" 
              @click="cancelForm" 
              class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
              Abbrechen
            </button>
            <button 
              type="submit" 
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Speichern
            </button>
          </div>
        </form>
      </div>
  
      <div v-if="isTagModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-96">
          <h2 class="text-xl font-bold mb-4">Tags für das Zitat auswählen</h2>
          <div class="grid grid-cols-2 gap-2 mb-4">
            <button
              v-for="tag in tags"
              :key="tag"
              @click="toggleTag(tag)"
              :class="[
                'px-4 py-2 rounded-lg border text-sm',
                selectedTags.includes(tag)
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
              ]"
            >
              {{ tag }}
            </button>
          </div>
          <div class="flex justify-end">
            <button @click="closeTagModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
              Abbrechen
            </button>
            <button @click="confirmTags" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Bestätigen
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  import { useAuth } from '~/composables/useAuth';
  
  const { user } = useAuth();
  const quotesStore = useQuotesStore();
  
  const quoteText = ref('');
  const isTagModalOpen = ref(false); 
  const selectedTags = ref<string[]>([]);
  
  const tags = ['Witzig', 'Inspirierend', 'Motivierend', 'Ironisch', 'Nachdenklich', 'Kurios']; 
  
  const toggleTag = (tag: string) => {
    if (selectedTags.value.includes(tag)) {
      selectedTags.value = selectedTags.value.filter(t => t !== tag);
    } else {
      selectedTags.value.push(tag);
    }
  };
  
  const cancelForm = () => {
    quoteText.value = '';
    selectedTags.value = [];
  };
  
  const handleSubmit = async () => {
    console.log('Zitat gepostet:', quoteText.value);
  
    if (quoteText.value.trim() !== '') {
      const quote = {
        likes: 0,
        quote: quoteText.value,
        showComments: false,
        user_uid: user?.value?.id,
        tags: selectedTags.value, 
      };
  
      console.log("Zitat nach Erstellung:", quote);
  
      try {
        await $fetch('/api/quotes/', {
          method: 'POST',
          body: quote,
        });
        cancelForm();
        quotesStore.loadQuotes();
      } catch (error) {
        console.error('Fehler beim Hinzufügen des Zitats:', error);
      }
    }
  };
  
  const openTagModal = () => {
    isTagModalOpen.value = true;
  };
  
  const closeTagModal = () => {
    isTagModalOpen.value = false;
  };
  
  const confirmTags = () => {
    console.log('Ausgewählte Tags:', selectedTags.value);
    closeTagModal(); 
  };

  const removeTag = (tag : string) => {
  selectedTags.value = selectedTags.value.filter(t => t !== tag);
};

  </script>
  
  <style scoped>
  /* Optional: additional custom styling */
  body {
    font-family: 'Arial', sans-serif;
  }
  
  .bg-gray-100 {
    background-color: #f7fafc;
  }
  </style>
  