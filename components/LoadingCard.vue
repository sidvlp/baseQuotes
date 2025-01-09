<template>
    <div>
      <div v-for="index in count" :key="index" class="flex justify-center items-start">
        <div class="space-y-4 max-w-screen-md w-full">
          <div class="bg-white border rounded-lg shadow-md p-6">
            <div class="flex justify-between">
              <div class="flex items-center">
                <img class="w-16 h-16 rounded-full shadow-lg mr-4" :src="item.profileImg" alt="Profile" />
                <div>
                  <h5 class="text-xl font-serif font-medium text-gray-400">{{ item.name }}</h5>
                  <span class="text-sm text-gray-400">{{ item.date }}</span>
                </div>
              </div>
            </div>
  
            <div class="mt-4 p-4 font-serif italic text-gray-400">
              <p>{{ item.quote }}</p>
            </div>
  
            <div class="flex mt-6">
              <button
                class="w-16 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                :disabled="item.likes === 0">
                <img src="/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                <span class="text-gray-400">{{ item.likes }}</span>
              </button>
  
              <button
                class="ml-2 w-16 px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                :disabled="item.comments === 0">
                <img src="/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
                <span class="text-gray-400">{{ item.comments }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>

<script lang="ts">
const  count  = 5

</script>