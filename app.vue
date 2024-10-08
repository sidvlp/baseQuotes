<template>
  <div>
    <h1>Zitatesammlung</h1>
    <button @click="openModal">Neues Zitat hinzufügen</button>
    
    <div v-if="isModalOpen">
      <div class="modal">
        <h2>Neues Zitat hinzufügen</h2>
        <textarea v-model="newQuote" placeholder="Zitat eingeben..."></textarea>
        <button @click="submitQuote">Hinzufügen</button>
        <button @click="closeModal">Abbrechen</button>
      </div>
    </div>

    <ul>
      <li v-for="quote in quotes" :key="quote.id">{{ quote.content }}</li>
    </ul>
 </div>
</template>

<script setup lang="ts">
import { ref, onMounted} from 'vue'
import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'
import  { $fetch } from 'ohmyfetch'

const supabase = createClient<Database>(
  'https://zbymxltswiumzqqzotwz.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpieW14bHRzd2l1bXpxcXpvdHd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjc3MTA0MTEsImV4cCI6MjA0MzI4NjQxMX0.DXmznTJbau9fhclfqKin4EIWtUyTsA2dkXlTPIPfER8'
)

let quotes = ref<{id: number, content: string | null}[]>([])
const isModalOpen = ref(false)
const newQuote = ref('')

async function fetchQuotes(){
  const { data, error } = await supabase.from('quotes').select('id, content')

  if(error){
    console.error('Fehler beim Abrufen der Zitate:', error)
  }else {
    quotes.value = data || []
  }

}

/* async function submitQuote() {
  if(newQuote.value.trim() !== ''){
    const {error} = await supabase
    .from('quotes')
    .insert([{content: newQuote.value}])

    if(error){
      console.error('Fehler beim Hinzufügen des Zitats:', error)
      console.log(error)
    }else{
      await $fetch('http://localhost:3000/api/postQuote', {
        method: 'POST',
        body: { message: newQuote.value}
      });
      await fetchQuotes();
      closeModal();
    }
  }
} */

async function submitQuote() {
  if(newQuote.value.trim() !== ''){
    const { error } = await supabase
      .from('quotes')
      .insert([{ content: newQuote.value }]);

    if (error) {
      console.error('Fehler beim Hinzufügen des Zitats:', error);
    } else {
      // Externer API-Aufruf an Express-Server
      await $fetch('http://localhost:3001/postQuote', {
        method: 'POST',
        body: { message: newQuote.value }
      });
      await fetchQuotes();
      closeModal();
    }
  }
}


  const openModal = () => {
    isModalOpen.value = true
  }

  const closeModal = () => {
    isModalOpen.value = false
    newQuote.value = ''
  }
  

  onMounted(() => {
    fetchQuotes()
  })



</script>