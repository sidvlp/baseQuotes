<template>
  <div>
    <h1>Zitatesammlung</h1>
    <button @click="openModal">Neues Zitat hinzufügen</button>
    
    <div v-if="isModalOpen">
      <div class="modal">
        <h2>Neues Zitat hinzufügen</h2>
        <textarea v-model="newQuote" placeholder="Zitat eingeben..."></textarea>
        <button @click="submitQuote">Hinzufügen</button>
        <button @click="closeModal">Abbrechen</button>
      </div>
    </div>

    <ul>
      <li v-for="quote in quotes" :key="quote.id">{{ quote.quote }}</li>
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
      await $fetch('/api/supabaseService', {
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

onMounted(() => {
  quotesStore.loadQuotes();
  quotesStore.subscribeToQuotes(); 
});
</script>
