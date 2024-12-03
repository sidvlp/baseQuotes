<template>
  <div class="p-6 dark:bg-gray-900 lg:px-12">
    <div class="flex items-center justify-between mb-6">
      <div>
        <!-- Große Überschrift mit Unterstrich -->
        <h1 v-if="user" class="text-4xl font-bold dark:text-white underline">Zitate, die das basecom Leben prägen</h1>
        <!-- Kurze Erklärung unter der Überschrift -->
        <p class="mt-2 text-lg text-gray-700 dark:text-gray-400">Teilen Sie Ihre Gedanken und fördern Sie den Austausch in unserem Arbeitsumfeld durch inspirierende Zitate und Diskussionen.</p>
      </div>
      <!-- Größeres Bild rechts neben der Überschrift -->
      <img
        src="../public/img/li.jpg"
        alt="Bild"
        class="w-96 h-96 object-cover rounded-lg shadow-lg"
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <FunctionCard
        title="Interaktives Teilen von Zitaten"
        content="Poste, Kommentiere oder like Zitate und lockere den Arbeitsalltag bei basecom auf."
      />
      <FunctionCard
        title="Zitat des Monats"
        content="Artificial Intelligence continues to evolve rapidly, with new breakthroughs coming almost every day."
      />
      <FunctionCard
        title="Slack-Integration"
        content="Quantum computing promises to revolutionize technology, with advancements coming faster than expected."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useAuth } from '~/composables/useAuth';

//const { user } = useAuth();

onMounted(async () => {
  
 // console.log("User", user);
});

</script>
