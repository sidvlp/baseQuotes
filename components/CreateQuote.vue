<template>
    <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-xl font-bold mb-4">Neues Zitat anlegen</h2>
        <textarea
          v-model="quoteText"
          placeholder="Zitat hier eingeben"
          class="w-full border rounded p-2 mb-4"
        ></textarea>
  
        <div>
          <h3 class="font-semibold mb-2">Beteiligte Personen angeben:</h3>
          <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
            Hinzufügen
          </button>
        </div>
  
        <div>
          <h3 class="font-semibold mb-2">Tags:</h3>
          <button 
            @click="openTagModal" 
            class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
            Hinzufügen
          </button>
        </div>
  
        <div class="flex justify-end">
          <button @click="closeModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
            Abbrechen
          </button>
          <button @click="openConfirmationModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Speichern
          </button>
        </div>
      </div>
  
      <!-- Bestätigungsmodal -->
      <div v-if="isConfirmationModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div class="bg-white rounded-lg p-6 w-80">
          <h3 class="text-lg font-semibold mb-4">Zitat posten?</h3>
          <p class="text-sm text-gray-600 mb-6">Sind Sie sicher, dass Sie das Zitat posten möchten?</p>
          <div class="flex justify-end">
            <button @click="cancelPost" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
              Abbrechen
            </button>
            <button @click="confirmPost" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Ja, posten
            </button>
          </div>
        </div>
      </div>
  
      <!-- Tag-Auswahl Modal -->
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

const quotesStore = useQuotesStore();

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['close']);

const quoteText = ref('');
const isConfirmationModalOpen = ref(false);
const isTagModalOpen = ref(false); // Tag modal steuern
const selectedTags = ref<string[]>([]);

const tags = ['Witzig', 'Inspirierend', 'Motivierend', 'Ironisch', 'Nachdenklich', 'Kurios']; // Beispiel-Tags

const toggleTag = (tag: string) => {
  if (selectedTags.value.includes(tag)) {
    selectedTags.value = selectedTags.value.filter(t => t !== tag);
  } else {
    selectedTags.value.push(tag);
  }
};

const closeModal = () => {
  emit('close');
};

const openConfirmationModal = () => {
  isConfirmationModalOpen.value = true;
};

const cancelPost = () => {
  isConfirmationModalOpen.value = false;
};

const confirmPost = async () => {
  isConfirmationModalOpen.value = false;
  console.log('Zitat gepostet:', quoteText.value);

  if (quoteText.value.trim() !== '') {
    const quote = {
      likes: 0,
      quote: quoteText.value,
      showComments: false,
      slack_id: '',
      tags: selectedTags.value, // Hier fügst du die Tags hinzu
    };

    console.log("Zitat nach Erstellung:", quote);

    try {
      await $fetch('/api/quotes/', {
        method: 'POST',
        body: quote,
      });
      await quotesStore.loadQuotes();
      quoteText.value = '';
      selectedTags.value = []; // Leert die Auswahl
      closeModal();
    } catch (error) {
      console.error('Fehler beim Hinzufügen des Zitats:', error);
    }
  }
};

// Tag Modal Funktionen
const openTagModal = () => {
  isTagModalOpen.value = true;
};

const closeTagModal = () => {
  isTagModalOpen.value = false;
};

const confirmTags = () => {
  console.log('Ausgewählte Tags:', selectedTags.value);
  closeTagModal(); // Schließt das Tag-Modal
};
</script>
