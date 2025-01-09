<template>
    <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
    <a href="#" class="block max-w-screen-md w-full p-6 border border-gray-200 rounded-lg shadow bg-gray-100">
      <h5 class="mb-2 text-2xl tracking-tight font-semibold font-crimson text-black">{{ title }}</h5>
      <p class="font-normal text-black">{{ content }}</p>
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
  