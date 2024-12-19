<template>
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center space-y-6">
   <div>
    <h1 class="text-white">Das Zitat des Montas</h1>
   </div>
    <div class="flex space-x-4">
      
      <div class="relative">
        <button
          @click="toggleDropdown('year')"
          class="w-40 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Jahr: {{ selectedYear }}
          <svg
            class="w-2.5 h-2.5 ml-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m1 1 4 4 4-4"
            />
          </svg>
        </button>
        <ul
          v-if="dropdowns.year"
          class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700"
        >
          <li
            v-for="year in years"
            :key="year"
            @click="selectYear(year)"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
          >
            {{ year }}
          </li>
        </ul>
      </div>


      <div class="relative">
        <button
          @click="toggleDropdown('month')"
          class="w-40 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Monat: {{ selectedMonth }}
          <svg
            class="w-2.5 h-2.5 ml-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m1 1 4 4 4-4"
            />
          </svg>
        </button>
        <ul
          v-if="dropdowns.month"
          class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700"
        >
          <li
            v-for="month in months"
            :key="month"
            @click="selectMonth(month)"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
          >
            {{ month }}
          </li>
        </ul>
      </div>
    </div>

   
    <div class="w-full max-w-lg">
      <Card v-if="qotm" :quote="qotm" />
      <p v-else class="text-center text-gray-700 dark:text-gray-300">
        Lade das Zitat des Monats...
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">

const quotesStore = useQuotesStore();
const qotm = computed(() => quotesStore.quoteOfTheMonth.value?.[0] || null);

//const mostLikedQuote = ref<Quote | null>(null);
 //const mostLikedQuote = useState<Quote[]>();
// Dropdown-Auswahlvariablen
const selectedYear = ref(new Date().getFullYear());
const selectedMonth = ref("Januar");
//ToDo: Jahre basierend auf der Tabelle DB
const years = ref([2024, 2023, 2022, 2021, 2020]);
const months = ref([
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
]);

//ToDo: 2 separate refs
const dropdowns = ref({ year: false, month: false });

const toggleDropdown = (type: "year" | "month") => {
  dropdowns.value[type] = !dropdowns.value[type];
};


const selectYear = (year : number) => {
  selectedYear.value = year;
  dropdowns.value.year = false;
};

const selectMonth = (month : string) => {
  selectedMonth.value = month;
  dropdowns.value.month = false;
};

/* const fetchMostLikedQuote = async () => {
  try {
   
    const response = await $fetch<Quote>(`/api/quotes/month?year=${selectedYear.value}&month=${selectedMonth.value}`);
      mostLikedQuote.value = response;

// Zugriff auf das 'users'-Objekt des Zitats
const user = response;

    
  console.log("Zitat des Monats:", mostLikedQuote.value);
  } catch (error) {
    console.error('Error fetching the most liked quote:', error);
  }
}; */

onMounted(async () => {
  await quotesStore.getQuoteOfTheMonth();
//  console.log("Hurensohn:", quotesStore.quoteOfTheMonth.value[0].users)
/*   const interval = setInterval(fetchMostLikedQuote,  60 * 1000);

  // Intervall bereinigen, wenn die Komponente zerstört wird
  onUnmounted(() => {
    clearInterval(interval);
  }); */
});

// Beobachten der Änderungen an Jahr und Monat
/* watch([selectedYear, selectedMonth], () => {
  fetchMostLikedQuote(); // Abrufen des Zitats bei Änderung der Auswahl
}); */
</script>
