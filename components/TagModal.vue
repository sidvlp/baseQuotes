<template>
    <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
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
          <button @click="closeModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
            Abbrechen
          </button>
          <button @click="confirmTags" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Bestätigen
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  
  // Props
  const props = defineProps({
    show: {
      type: Boolean,
      required: true,
    },
  });
  
  // Emits
  const emit = defineEmits(['close', 'confirm']);
  
  const tags = ref([
    'Witzig',
    'Inspirierend',
    'Motivierend',
    'Ironisch',
    'Nachdenklich',
    'Kurios',
    'Teamwork',
    'Freundlich',
    'Kreativ',
    'Projektbezogen',
  ]);
  
  const selectedTags = ref<string[]>([]);
  
  const toggleTag = (tag: string) => {
    if (selectedTags.value.includes(tag)) {
      selectedTags.value = selectedTags.value.filter((t) => t !== tag);
    } else {
      selectedTags.value.push(tag);
    }
  };
  
  const confirmTags = () => {
    console.log('Ausgewählte Tags:', selectedTags.value);
    emit('confirm', selectedTags.value); // Gibt die ausgewählten Tags zurück
  };
  
  const closeModal = () => {
    emit('close'); // Schließt das Modal
  };
  </script>
  