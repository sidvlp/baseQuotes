<template>
 <div class=" bg-gray-50">
  <div class="bg-gray-200 shadow-lg p-6 max-w-3xl mx-auto">
      <div class="flex flex-col lg:flex-row items-center justify-between">
        <div class="lg:w-1/2">
          <h1 class="text-3xl text-black">
            Zitate, die das basecom Leben prägen
          </h1>
         
        </div>
        <img
          src="../public/img/basecom.png"
          alt="basecom Logo"
          class="w-full lg:w-96 h-auto lg:h-96 object-cover rounded-lg shadow-lg mt-4 lg:mt-0"
        />
      </div>

      <div class="flex flex-col mt-6 gap-6">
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
          content="Für die Zitatesammlung gibt es einen Slack-Channel in unserem basecom Workspace mit dem Namen 'Zitatesammlung'. Verwende dort den Befehl
          '/quote', um ein neues Zitat anzulegen. Zitate werden sowohl in Slack als auch hier gepostet."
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
