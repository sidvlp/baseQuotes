<template>
  <div class="p-6 flex justify-center">
    <div class="max-w-screen-md p-4 rounded-lg bg-gray-50 w-full">
      <!-- Container for title and image, responsive on larger screens -->
      <div class="flex flex-col lg:flex-row items-center mb-10 justify-between">
        <div class="lg:w-1/2">
          <h1 class="text-3xl font-bold text-black">
            Zitate, die das basecom Leben prägen
          </h1>
          <p class="mt-2 text-lg text-black">
            Teile lustige oder erinnerungswürdige Zitate aus deinem Arbeitsalltag bei basecom mit deinen Kollegen und Kolleginnen.
          </p>
        </div>
        <!-- Adjusted image size for responsiveness -->
        <img
          src="../public/img/basecom.png"
          alt="basecom Logo"
          class="w-full lg:w-96 h-auto lg:h-96 object-cover rounded-lg shadow-lg mt-4 lg:mt-0"
        />
      </div>

      <!-- Flexbox for FunctionCards, with responsiveness at medium screens -->
      <div class="flex flex-col md:flex-row justify-between gap-4">
        <FunctionCard
          title="Interaktives Teilen von Zitaten"
          content="Die Zitatesammlung von basecom verfolgt das Ziel, den Arbeitsalltag aufzulockern. Hier kannst du lustige oder erinnerungswürdige Zitate aus deinem Arbeitsalltag mit deinen Kollegen teilen."
        />
        <FunctionCard
          title="Zitat des Monats"
          content="Am 01. jeden Monats wird das Zitat des Monats gekürt. Das Zitat des Monats ist das Zitat mit den meisten positiven Bewertungen des Vormonats."
        />
        <FunctionCard
          title="Slack-Integration"
          content="Für die Zitatesammlung gibt es auch einen Slack-Channel in unserem basecom Workspace mit dem Namen 'Zitatesammlung'."
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["auth"]
})
</script>
