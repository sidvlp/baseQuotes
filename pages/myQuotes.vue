<template>
      <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
    <div class=" bg-gray-50">
        <div class="bg-gray-200  shadow-lg p-6 max-w-3xl mx-auto">
   <div class="min-h-screen">
        <h1 class="text-3xl text-center text-black font-crimson">Meine Zitate</h1>
        <div class="flex justify-center items-start mt-4">
          <div class="space-y-4 max-w-screen-md w-full">
         <div v-for="quote in quotes" :key="quote.id" class="">
            <Card v-if="quote" :quote="quote" :isEditable="true" :isQuoteOfTheMonth="quote.isQuoteOfTheMonth"/>
         </div>
         </div>
         </div>
    </div>
</div>
</div>
</template>

<script setup lang="ts">


const quotesStore = useQuotesStore();
const quotes =  quotesStore.userQuotes;

console.log("userqoutes:", quotes);



onMounted(async () => {
    await quotesStore.fetchUserQuotes();
})

</script>