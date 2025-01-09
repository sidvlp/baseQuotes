<template>
    <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
  <div class=" bg-gray-50">
    <div class="bg-gray-200 rounded p-6 max-w-3xl mx-auto">
      <div class="flex flex-col lg:flex-row items-center justify-between gap-4">
        <div class="lg:w-1/2 text-center lg:text-left">
          <h1 class="text-3xl text-black font-bold font-crimson">
            Zitate, die das basecom Leben prägen
          </h1>
        </div>
        <img
          src="../public/img/basecom.png"
          alt="basecom Logo"
          class="w-full lg:w-96 h-auto object-cover rounded-lg shadow-lg"
        />
      </div>

      <div class="flex flex-col mt-4 sm:mt-6 lg:mt-8 gap-4 sm:gap-6 lg:gap-8">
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
          content="Für die Zitatesammlung gibt es einen Slack-Channel in unserem basecom Workspace mit dem Namen 'Zitatesammlung'. Verwende dort den Befehl '/quote', um ein neues Zitat anzulegen. Zitate werden sowohl in Slack als auch hier gepostet."
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
});
</script>
