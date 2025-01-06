<template>
    <div class="min-h-screen bg-gray-50 p-4">
        <h1 class="text-2xl text-center text-black">Meine Zitate</h1>
        <div class="flex justify-center items-start mt-4">
          <div class="space-y-4 max-w-screen-md w-full">
         <div v-for="quote in quotes" :key="quote.id" class="">
            <Card v-if="quote" :quote="quote" :isEditable="true" :isQuoteOfTheMonth="quote.isQuoteOfTheMonth"/>
         </div>
         </div>
         </div>
    </div>
</template>

<script setup lang="ts">


const userStore = useUserStore(); 
const quotesStore = useQuotesStore();
const quotes = quotesStore.userQuotes;

console.log("userqoutes:", quotes);



onMounted(async () => {
    await quotesStore.fetchUserQuotes(userStore.user?.id as number);
})

</script>