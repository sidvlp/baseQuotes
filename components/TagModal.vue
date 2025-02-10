<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
  <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-xl font-bold mb-4">Wähle passende Tags aus</h2>
        <div class="grid grid-cols-2 gap-2 mb-4">
          <button v-for="tag in tags" @click="toggleTags(tag)" :class="[
                    'px-4 py-2 rounded-lg border text-sm',
                    selectedTags.some(selected => selected.id === tag.id)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
                ]">
                    {{ `${tag.name}` }}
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
  const metadata = useMetadata();

const emit = defineEmits(['close', 'confirm']);
const selectedTags = ref<Tag[]>([]);
const tags = metadata.tags;
const { preSelectedTags } = defineProps<{ preSelectedTags?: Tag[] }>();

onMounted(async () => {
    if (preSelectedTags) {
        selectedTags.value = preSelectedTags.map(pre => toRaw(pre.tags || pre));
    }
    await metadata.getTags();
});

const toggleTags = (tag: Tag) => {

    const tagIndex = selectedTags.value.findIndex(selected => selected.id === tag.id);
    if (tagIndex !== -1) {
      selectedTags.value.splice(tagIndex, 1);
    } else {
      selectedTags.value.push(tag);
    }
};

const confirmTags = () => {
    emit('confirm', selectedTags.value);
    closeModal();
};

const closeModal = () => {
    emit('close');
};
  
  /* const { preSelectedTags } = defineProps<{ preSelectedTags: string[] }>();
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
    'Studierende',
    'Ernsthaft',
    'Provokativ'
  ]);
  
  const selectedTags = ref<string[]>([]);

onMounted(() => {
  selectedTags.value = [...preSelectedTags]; 
});  
  const toggleTag = (tag: string) => {
    if (selectedTags.value.includes(tag)) {
      selectedTags.value = selectedTags.value.filter((t) => t !== tag);
    } else {
      selectedTags.value.push(tag);
    }
  };
  
  const confirmTags = () => {
  emit('confirm', selectedTags.value); 
  closeModal();
};
  
  const closeModal = () => {
    emit('close'); 
  }; */
  </script>
  