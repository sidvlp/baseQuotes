<template>
    <div class="space-y-6">
      <Quote
        v-for="quote in quotes"
        :key="quote.id"
        :content="quote.content"
        :author="quote.author"
        :createdAt="formatDate(quote.created_at)"
        :likes="quote.likes"
        :comments="quote.comments"
      />
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';

  
  const quotes = ref([]);
  
  onMounted(async () => {
    try {
      const response = await fetch('/api/quotes'); 
      const data = await response.json();
      quotes.value = data;
    } catch (error) {
      console.error('Fehler beim Abrufen der Zitate:', error);
    }
  });
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('de-DE', options);
  };
  </script>
  