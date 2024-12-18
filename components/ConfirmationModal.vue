<template>
    <div>
      <!-- Trigger Button -->
      <button
        @click="openModal"
        class="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Zitat anlegen
      </button>
  
      <!-- Modal -->
      <div v-if="isModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white p-6 rounded-lg shadow-lg w-80">
          <h2 class="text-lg font-semibold mb-4">Bestätigung</h2>
          <p class="mb-6">Bist du sicher, dass das Zitat angelegt werden soll?</p>
          <div class="flex justify-end space-x-4">
            <button
              @click="confirmAction"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Ja
            </button>
            <button
              @click="closeModal"
              class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Nein
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue';
  
  export default {
    name: 'ConfirmModal',
    setup(_, { emit }) {
     
      const isModalOpen = ref(false);
  
     
      const openModal = () => {
        isModalOpen.value = true;
      };
  

      const closeModal = () => {
        isModalOpen.value = false;
      };
  
      
      const confirmAction = () => {
        closeModal();
   
        emit('confirm');
      };
  
      return {
        isModalOpen,
        openModal,
        closeModal,
        confirmAction,
      };
    },
  };
  </script>
  
  <style scoped>
  /* Optional: Add your custom styles for the modal here */
  </style>
  