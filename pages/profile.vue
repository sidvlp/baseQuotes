<template>
  <div>
    <span v-if="user">{{ user.email }}</span>
    <span v-else>Kein Nutzer</span>

    <!-- Liste der Zitate -->
    <div v-if="userQuotes && userQuotes.length > 0">
      <ul>
        <li v-for="quote in userQuotes" :key="quote.id">
          {{ quote.quote }}
        </li>
      </ul>
    </div>
    <div v-else>
      <p>Keine Zitate gefunden.</p>
    </div>
  </div>
</template>
  
  <script setup lang="ts">
  import { useUserStore } from '~/stores/user';
  
  const userStore = useUserStore(); 
  const user = userStore.user; 
  const userQuotes = ref<Quote[] | null>(null);


  const fetchUserQuotes = async () => {
    const data = await $fetch<Quote[]>('/api/quotes/userQuotes', {
        method: 'POST',
        body: JSON.stringify(userStore.user?.id)
      });
      userQuotes.value = data;
      console.log("UserQuotes:", userQuotes.value)
    } 
  



  onMounted(() => {
    fetchUserQuotes();
  })
  </script>
  