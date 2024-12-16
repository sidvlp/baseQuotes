
<template>
  <div class="p-6 dark:bg-gray-900 lg:px-12">
    <div class="flex items-center justify-between mb-6">
      <div>
       
        <h1 class="text-4xl font-bold dark:text-white underline">Zitate, die das basecom Leben prägen</h1>
  
        <p class="mt-2 text-lg text-gray-700 dark:text-gray-400">Teilen Sie Ihre Gedanken und fördern Sie den Austausch in unserem Arbeitsumfeld durch inspirierende Zitate und Diskussionen.</p>
      </div>
      
      <img
        src="../public/img/li.jpg"
        alt="Bild"
        class="w-96 h-96 object-cover rounded-lg shadow-lg"
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <FunctionCard
        title="Interaktives Teilen von Zitaten"
        content="Poste, Kommentiere oder like Zitate und lockere den Arbeitsalltag bei basecom auf."
      />
      <FunctionCard
        title="Zitat des Monats"
        content="Artificial Intelligence continues to evolve rapidly, with new breakthroughs coming almost every day."
      />
      <FunctionCard
        title="Slack-Integration"
        content="Quantum computing promises to revolutionize technology, with advancements coming faster than expected."
      />
    </div>
  </div>
  <div class="dark:bg-gray"></div>

</template>

<script setup lang="ts">


import { useUserStore } from '@/stores/user'
import { computed } from 'vue'



onMounted( async() =>{
  const store = useUserStore()
  store.$patch;
//const { name, doubleCount, count } = store
const userCookie = useCookie('user_data');
//console.log(userCookie.value);
const id  = userCookie.value;
userCookie.value = null;
//console.log("Gelöscht:", userCookie.value);


try {
  const user = await $fetch(`/api/users/${id}`, {
    method: 'GET', 
  });
  //console.log('User in index:', user);
  store.setUser(user as User);
} catch (error) {
  console.log('Fehler beim User-Fetch:', error);
}
})

</script>

<style scoped>
/* Styles für den Button */
.increment-button {
  display: inline-block; /* Button sichtbar machen */
  padding: 10px 20px; /* Innenabstand für besseres Aussehen */
  font-size: 16px; /* Textgröße erhöhen */
  color: #fff; /* Textfarbe */
  background-color: #007bff; /* Blaue Hintergrundfarbe */
  border: none; /* Rahmen entfernen */
  border-radius: 5px; /* Ecken abrunden */
  cursor: pointer; /* Zeiger ändern, um Klickbarkeit zu signalisieren */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Leichter Schatten */
  transition: background-color 0.3s ease; /* Weicher Übergang bei Hover */
}
</style>