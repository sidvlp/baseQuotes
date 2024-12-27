<template>
    <div class=" p-4">
        <h1 class="text-2xl text-center text-black">Meine Zitate</h1>
  
         <div v-for="quote in userQuotes" :key="quote.id">
            <Card v-if="quote" :quote="quote" :isEditable="true"/>
         </div>
    </div>
</template>

<script setup lang="ts">

const userStore = useUserStore(); 
const user = ref(userStore.user); 

const userQuotes = ref<Quote[] | null>(null);
console.log("userqoutes:", userQuotes);

const fetchUserQuotes = async () => {
  const data = await $fetch<Quote[]>('/api/quotes/userQuotes', {
    method: 'POST',
    body: JSON.stringify(userStore.user?.id)
  });
  userQuotes.value = data;
  console.log("UserQuotes:", userQuotes.value);
};

onMounted(async () => {
    await fetchUserQuotes();
})

</script>