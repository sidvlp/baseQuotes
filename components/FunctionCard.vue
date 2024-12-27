<template>
    <a href="#" class="block max-w-screen-md w-full p-6 border border-gray-200 rounded-lg shadow bg-gray-100">
      <h5 class="mb-2 text-2xl font-semibold tracking-tight text-black">{{ title }}</h5>
      <p class="font-normal text-gray-700 dark:text-gray-400">{{ content }}</p>
    </a>
  </template>
  
  <script setup>
  defineProps({
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    }
  });
  </script>
  