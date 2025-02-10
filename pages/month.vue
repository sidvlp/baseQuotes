<template>
  <div class="min-h-screen bg-gray-50">
    <div class="bg-gray-200 rounded-lg p-6 max-w-3xl mx-auto">
      <h5 class="mb-6 text-3xl text-black text-center font-crimson flex items-center justify-center">
        Zitat des Monats
        <span class="ml-2 relative group">
          <img src="../public/img/info.png" alt="Info Icon" class="w-5 h-5 cursor-pointer">
          <span
            class="absolute left-1/2 transform -translate-x-1/2 mt-2 z-50 w-48 bg-gray-800 text-white text-sm rounded-lg px-4 py-2 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-0 transition-all duration-200">
            Das Zitat mit den meisten positiven Bewertungen des jeweiligen Monats.
          </span>
        </span>
      </h5>

      <div class="flex justify-center gap-4">
        <div class="relative">
          <button @click="toggleDropdown('year')"
            class="w-full sm:w-36 text-black bg-blue-200 hover:bg-blue-300 focus:ring-4 focus:ring-blue-300 focus:outline-none font-medium rounded-lg text-lg px-5 py-2.5 shadow-md transition-all flex items-center justify-between min-h-[48px]">
            <span v-if="selectedYear">{{ selectedYear }}</span>
            <span v-else>Loading...</span>
            <svg class="w-3 h-3 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="m1 1 4 4 4-4" />
            </svg>
          </button>
          <ul v-if="dropdowns.year"
            class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow-lg z-10">
            <li v-for="year in filteredYears" :key="year" @click="selectYear(year)"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100 cursor-pointer transition">
              {{ year }}
            </li>
          </ul>
        </div>

        <div class="relative">
          <button @click="toggleDropdown('month')"
            class="w-full sm:w-36 text-black bg-blue-200 hover:bg-blue-300 focus:ring-4 focus:ring-blue-300 focus:outline-none font-medium rounded-lg text-lg px-5 py-2.5 shadow-md transition-all flex items-center justify-between min-h-[48px]">
            <span v-if="selectedMonth">{{ selectedMonth }}</span>
            <span v-else>Loading...</span>
            <svg class="w-3 h-3 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="m1 1 4 4 4-4" />
            </svg>
          </button>
          <ul v-if="dropdowns.month"
            class="absolute mt-2 w-40 bg-white divide-y divide-gray-100 rounded-lg shadow-lg z-10">
            <li v-for="month in filteredMonths" :key="month" @click="selectMonth(month)"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100 cursor-pointer transition">
              {{ month }}
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-6">
        <Card v-if="qotm" :quote="qotm" :is-quote-of-the-month="qotm.isQuoteOfTheMonth" is-editable="false" />
        <div v-else class="animate-pulse">
          <div class="flex justify-center items-start">
            <div class="space-y-4 max-w-screen-md w-full">
              <div class="bg-white border rounded-lg shadow-md p-6">
                <div class="flex justify-between">
                  <div class="flex items-center">
                    <img class="w-16 h-16 rounded-full shadow-lg mr-4" src="/img/profile.png" alt="Profile" />
                    <div>
                      <h5 class="text-xl font-serif font-medium text-gray-400">...</h5>
                      <span class="text-sm text-gray-400">...</span>
                    </div>
                  </div>
                </div>

                <div class="mt-4 p-4 font-serif italic text-gray-400">
                  <p>...</p>
                </div>

                <div class="flex mt-6">
                  <button
                    class="w-16 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center cursor-default"
                    disabled>
                    <img src="/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                    <span class="text-gray-400">0</span>
                  </button>

                  <button
                    class="ml-2 w-16 px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 flex items-center justify-center cursor-default"
                    disabled>
                    <img src="/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
                    <span class="text-gray-400">0</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const quotesStore = useQuotesStore();
const qotm = computed(() => quotesStore.quoteOfTheMonth.value);

console.log("qew", qotm)

const selectedYear = ref<string>();
const selectedMonth = ref<string>();
const years = ref<string[]>([]);
const months = ref<string[]>([]);




const dropdowns = ref({ year: false, month: false });

const toggleDropdown = (type: "year" | "month") => {
  dropdowns.value[type] = !dropdowns.value[type];
};


const selectYear = async (year: string) => {
  selectedYear.value = year;
  dropdowns.value.year = false;
  updateMonths();
  if (selectedYear.value && selectedMonth.value) {
    await quotesStore.getQuoteOfTheMonth(selectedYear.value, selectedMonth.value);

  }
};

const selectMonth = async (month: string) => {
  selectedMonth.value = month;
  dropdowns.value.month = false;
  if (selectedYear.value && selectedMonth.value) {
    await quotesStore.getQuoteOfTheMonth(selectedYear.value, selectedMonth.value);

  }
};


const updateMonths = () => {
  if (!selectedYear.value) return;

  const availableMonths = quotesStore.allQuotesOfTheMonth.value
    ?.filter((quote: QuoteOfTheMonth) => quote.year === selectedYear.value)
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

  const availableYears = quotesStore.allQuotesOfTheMonth.value?.map(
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

<style>
/* .bg-gray-50 {
  background: linear-gradient(to bottom, #e5e7eb, #f3f4f6);
}
 */
</style>
