<template>

<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white rounded-lg p-6 w-80">
        <template v-if="postDelete">
          <h3 class="text-lg font-semibold mb-4">Gelöscht!</h3>
          <p class="text-sm text-gray-600 mb-6">Zitat erfolgreich gelöscht.</p>
          <div class="flex justify-end">
            <button @click="closeModal"
              class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200">
              OK
            </button>
          </div>
        </template>
        <template v-else>
          <h3 class="text-lg font-semibold mb-4">Zitat löschen?</h3>
          <p class="text-sm text-gray-600 mb-6">Sind Sie sicher, dass Sie das Zitat löschen möchten?</p>
          <div class="flex justify-end">
            <button @click="closeModal"
              class="bg-blue-500 px-6 py-3 rounded-lg text-white hover:bg-blue-600 mr-2 transition duration-200">
              Abbrechen
            </button>
            <button @click="deleteQuote(quote.id)"
              class="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition duration-200">
              Ja, löschen
            </button>
          </div>
        </template>
      </div>
    </div>
</template>
<script setup lang="ts">
const { quote } = defineProps(['quote']);
const emit = defineEmits(['close', 'confirm']);
const postDelete = ref(false);
const quoteStore = useQuotesStore();

const closeModal = () => {
    emit('close');
}

const deleteQuote = async (quoteId : number) => {
 
    quoteStore.deleteQuote(quoteId);
    postDelete.value = true;
    quoteStore.loadQuotes();
  };

</script>