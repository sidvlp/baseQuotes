
<template>
  <div class="p-6 bg-gray-50 lg:px-12">
    <div class="flex items-center justify-between mb-6">
      <div>
       
        <h1 class="text-4xl font-bold text-black underline">Zitate, die das basecom Leben prägen</h1>
  
        <p class="mt-2 text-lg text-black">Teilen Sie Ihre Gedanken und fördern Sie den Austausch in unserem Arbeitsumfeld durch inspirierende Zitate und Diskussionen.</p>
      </div>
      
      <img
        src="../public/img/basecom.png"
        alt="Bild"
        class="w-96 h-96 object-cover rounded-lg shadow-lg"
      />

      
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <FunctionCard
        title="Interaktives Teilen von Zitaten"
        content="Die Zitatesammlung von basecom verfolgt das Ziel den Arbeitsalltag aufzulockern. Hier kannst du lustige oder erinnerungswürdige Zitate aus deinem Arbeitsalltag mit deinen Kollegen teilen."
      />
      <FunctionCard
        title="Zitat des Monats"
        content="Am 01. jeden Monats wird das Zitat des Monats gekürt. Das Zitat des Monats, ist das Zitat mit den meisten positiven Bewertungen des Vormonats."
      />
      <FunctionCard
        title="Slack-Integration"
        content="Für die Zitatesammlung gibt es auch einen Slack-Channel in unserem basecom Workspace mit dem Namen 'Zitatesammlung'. "
      />
    </div>
   
  </div>
  <div class="dark:bg-gray"></div>

</template>

<script setup lang="ts">
definePageMeta({
  middleware: ["auth"]
})

</script>


















<!-- <style scoped>
/* Styles für den Button */
.increment-button {
  display: inline-block; /* Button sichtbar machen */
  padding: 10px 20px; /* Innenabstand für besseres Aussehen */
  font-size: 16px; /* Textgröße erhöhen */
  color: #fff; /* Textfarbe */
  background-color: #007bff; /* Blaue Hintergrundfarbe */
  border: none; /* Rahmen entfernen */
  border-radius: 5px; /* Ecken abrunden */
  cursor: pointer; /* Zeiger ändern, um Klickbarkeit zu signalisieren */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Leichter Schatten */
  transition: background-color 0.3s ease; /* Weicher Übergang bei Hover */
}
</style> -->