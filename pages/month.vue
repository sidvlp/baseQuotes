<template>
    <div v-if="mostLikedQuote">
      <h2>Most Liked Quote</h2>
      <p>{{ mostLikedQuote[0].quote }}</p>
      <p>Likes: {{ mostLikedQuote[0].likes }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted } from 'vue';
  
  const mostLikedQuote = ref(null);
  
  const fetchMostLikedQuote = async () => {
    
    try {
      mostLikedQuote.value = await $fetch('/api/quotes/month');
      console.log("Zitat des MOnats", mostLikedQuote.value);
    } catch (error) {
      console.error('Error fetching the most liked quote:', error);
    }
  };
  
  onMounted(() => {
    // Initialer Abruf
    fetchMostLikedQuote();
  
    // Intervall für wiederholte Abrufe
    const interval = setInterval(fetchMostLikedQuote,  60 * 1000);
  
    // Intervall bereinigen, wenn die Komponente zerstört wird
    onUnmounted(() => {
      clearInterval(interval);
    });
  });
  </script>
  
