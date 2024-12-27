<template>
   <!--  <div class="max-w-screen-md mx-auto">
      <form class="relative">
        <div class="flex items-center relative">
          <div class="flex-1">
            <input type="search" id="default-search" v-model="searchQuery"
              class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white-300 dark:placeholder-gray-400 text-black-100 dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Starte die Suche..." />
          </div>

          <button type="button" @click="toggleFilters" :class="[
            'ms-2 p-2 shadow rounded-lg',
            showFilters ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          ]">
            <img src="../public/img/filter.png" alt="Filter Icon" class="w-5 h-5" />
          </button>

        </div>
        <div v-if="showFilters"
          class="mt-4 p-6 bg-gray-50 border rounded-lg shadow-lg">
          <div class="mb-6">
            <h3 class=" text-black">Beteiligte Kollegen:</h3>
            <div class="flex flex-wrap gap-3">
              <div v-for="user in selectedUsers" :key="user.id"
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                <span>{{ `${user.vorname} ${user.nachname}` }}</span>
                <button type="button" @click="removeUser(user)" class="text-gray-500 hover:text-red-500">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openUserModal"
              class="mt-4 bg-blue-400 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
              Hinzufügen
            </button>
          </div>

          <div class="mb-6">
            <h3 class="text-black">Tags:</h3>
            <div class="flex flex-wrap gap-3">
              <div v-for="tag in selectedTags" :key="tag"
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                <span>{{ tag }}</span>
                <button @click="removeTag(tag)" class="text-gray-500 hover:text-red-500">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openTagModal"
              class="mt-4 bg-blue-400 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
              Hinzufügen
            </button>
          </div>

          <div>
            <label for="sort-order" class=" block text-black mb-2">
              Sortieren:
            </label>
            <select id="sort-order" v-model="sortOrder"
              class="block w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-300 text-gray-800 dark:text-black shadow-sm">
              <option value="newest">Neueste Zitate zuerst</option>
              <option value="oldest">Älteste Zitate zuerst</option>
            </select>
          </div>
        </div>

      </form>
    </div>
 -->

</template>
<script setup lang="ts">
const searchQuery = ref('');
const showFilters = ref(false);

const sortOrder = ref<'newest' | 'oldest'>('newest');

const selectedTags = ref<string[]>([]);
const selectedUsers = ref<User[]>([]);
const toggleFilters = () => {
  showFilters.value = !showFilters.value;
};
</script>