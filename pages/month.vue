<template>
   <div class="min-h-screen bg-white-500 flex justify-center p-4">
    <div class="max-w-screen-md w-full p-6 rounded-lg shadow bg-gray-100">
    <div class=" rounded-lg bg-gray-100">
      <a href="#">
        <h5 class="mb-2 text-2xl tracking-tight text-black">Das Zitat des Monats</h5>
      </a>
      <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Willkommen beim Zitat des Monats! Hier erfährst du
        alles über die inspirierendsten Zitate unseres Unternehmens.
      </p>
      <p class="mt-2 text-gray-600">
        Am <strong>1. jedes Monats</strong> wird das Zitat mit den meisten Likes aus dem Vormonat als <em>Zitat des
          Monats</em> ausgezeichnet.
        Es repräsentiert die beliebtesten Beiträge unserer Gemeinschaft und steht als Symbol für Kreativität und
        Inspiration.
      </p>
      <h2 class="mt-6 text-2xl text-black">Ältere Zitate entdecken</h2>
      <p class="mt-2 text-gray-600">
        Du möchtest frühere Zitate des Monats ansehen? Kein Problem! Wähle einfach das Jahr und den Monat aus, um durch
        die Highlights vergangener Monate zu stöbern.
      </p>
      <div class="flex space-x-4 justify-center mt-6">
      <div class="relative">
        <button @click="toggleDropdown('year')"
          class="w-45 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
          Jahr: {{ selectedYear }}
          <svg class="w-2.5 h-2.5 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m1 1 4 4 4-4" />
          </svg>
        </button>
        <ul v-if="dropdowns.year"
          class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700">
          <li v-for="year in filteredYears" :key="year" @click="selectYear(year)"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer">
            {{ year }}
          </li>
        </ul>
      </div>

      <div class="relative">
        <button @click="toggleDropdown('month')"
          class="w-45 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
          Monat: {{ selectedMonth }}
          <svg class="w-2.5 h-2.5 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m1 1 4 4 4-4" />
          </svg>
        </button>
        <ul v-if="dropdowns.month"
          class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700">
          <li v-for="month in filteredMonths" :key="month" @click="selectMonth(month)"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer">
            {{ month }}
          </li>
        </ul>
      </div>
    </div>

    <div class="max-w-screen-md w-full ">
      <Card v-if="qotm" :quote="qotm"/>
      <p v-else class="text-center text-gray-700 dark:text-gray-300">
        Lade das Zitat des Monats...
      </p>
    </div>
    </div>

  
    </div>
  </div>
</template>

<script setup lang="ts">

const quotesStore = useQuotesStore();
var qotm = quotesStore.quoteOfTheMonth.value;

console.log("qew", qotm)

const selectedYear = ref<string>();
const selectedMonth = ref<string>();
const years = ref<string[]>([]);
const months = ref<string[]>([]);




const dropdowns = ref({ year: false, month: false });

const toggleDropdown = (type: "year" | "month") => {
  dropdowns.value[type] = !dropdowns.value[type];
};


const selectYear = (year: string) => {
  selectedYear.value = year;
  dropdowns.value.year = false;
  updateMonths();
  if (selectedYear.value && selectedMonth.value)
    quotesStore.getQuoteOfTheMonth(selectedYear.value, selectedMonth.value)
  qotm = quotesStore.quoteOfTheMonth.value;
};

const selectMonth = (month: string) => {
  selectedMonth.value = month;
  dropdowns.value.month = false;
  if (selectedYear.value && selectedMonth.value)
    quotesStore.getQuoteOfTheMonth(selectedYear.value, selectedMonth.value)
  qotm = quotesStore.quoteOfTheMonth.value;

};

const updateMonths = () => {
  if (!selectedYear.value) return;

  const availableMonths = quotesStore.allQuotesOfTheMonth.value
    .filter((quote: QuoteOfTheMonth) => quote.year === selectedYear.value)
    .map((quote: QuoteOfTheMonth) => quote.month);

  months.value = Array.from(new Set(availableMonths));
  selectedMonth.value = months.value[0];
};


const filteredYears = computed(() => {
  return years.value.filter(year => year !== selectedYear.value);
});

const filteredMonths = computed(() => {
  return months.value.filter(month => month !== selectedMonth.value);
});



onMounted(async () => {

  await quotesStore.getAllQuotesOfTheMonth();

  const availableYears = quotesStore.allQuotesOfTheMonth.value.map(
    (quote: QuoteOfTheMonth) => quote.year
  );

  years.value = Array.from(new Set(availableYears)).sort(
    (a, b) => parseInt(b) - parseInt(a)
  );

  selectedYear.value = years.value[0];

  updateMonths();
  selectedMonth.value = months.value[0];
  console.log(selectedYear.value, selectedMonth.value);
  await quotesStore.getQuoteOfTheMonth(selectedYear.value, selectedMonth.value);

  console.log(qotm)
});


</script>
