<template>
  <div class=" bg-gray-50">
    <div class="bg-gray-200 p-6 max-w-3xl mx-auto">
      <h5 class="mb-6 text-3xl text-black text-center font-crimson">Zitatesammlung</h5>
      <div class="max-w-screen-md mx-auto">
        <form class="relative">
          <div class="flex items-center relative">
            <div class="flex-1 relative">
              <input type="search" id="default-search" v-model="searchQuery"
                class="block w-full p-4 text-gray-900 border border-gray-300 rounded-lg bg-white-300 dark:placeholder-gray-400 text-black-100"
                placeholder="Starte die Suche..." />
              <div class="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                <img src="../public/img/search.png" alt="search" class="h-6" />
              </div>
            </div>
            <button type="button" @click="toggleFilters" :class="[
              'ms-2 p-2 rounded-lg relative',
              showFilters ? 'bg-blue-200 shadow text-white hover:bg-blue-200' : 'text-gray-700 hover:bg-blue-200'
            ]">
              <img src="../public/img/filter.png" alt="Filter Icon" class="w-5 h-5" />
              <span v-if="activeFilterCount > 0"
                class="absolute -top-1 -right-1 bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {{ activeFilterCount }}
              </span>
            </button>
          </div>
          <div v-if="showFilters" class="mt-4 p-6 bg-gray-100 border rounded-lg shadow">
            <div class="mb-6">
              <div class="text-center font-semibold">
                {{ filteredQuotes.length }} <span>gefunden Zitate</span>
              </div>
              <div class="flex items-center justify-between">
                <h3 class=" text-lg dark:text-black">
                  Beteiligte Personen
                </h3>
                <button type="button" @click="openModal('userModal')"
                  class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
                  <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
                </button>
              </div>
              <div class="flex flex-wrap gap-3">
                <div v-for="user in selectedItems.users" :key="user.id"
                  class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                  <span>{{ `${user.vorname} ${user.nachname}` }}</span>
                  <button type="button" @click="removeItem('users', user)" class="text-gray-500 hover:text-red-500">
                    &times;
                  </button>
                </div>
              </div>

            </div>

            <div class="mb-6">
              <div class="flex items-center justify-between">
                <h3 class=" text-lg dark:text-black">Tags
                </h3>
                <button type="button" @click="openModal('tagModal')"
                  class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
                  <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
                </button>
              </div>
              <div class="flex flex-wrap gap-3">
                <div v-for="tag in selectedItems.tags" :key="tag.id"
                  class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                  <span>{{ tag.name }}</span>
                  <button @click="removeItem('tags', tag)" class="text-gray-500 hover:text-red-500">
                    &times;
                  </button>
                </div>
              </div>

            </div>

            <div class="mb-6">
              <div class="flex items-center justify-between">
                <h3 class=" text-lg dark:text-black">
                  Abteilung
                </h3>
                <button type="button" @click="openModal('businessUnitModal')"
                  class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
                  <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
                </button>
              </div>
              <div class="flex flex-wrap gap-3">
                <div v-for="businessUnit in selectedItems.businessUnits" :key="businessUnit.id"
                  class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                  <span>{{ businessUnit.name }}</span>
                  <button @click="removeItem('businessUnits', businessUnit)" class="text-gray-500 hover:text-red-500">
                    &times;
                  </button>
                </div>
              </div>

            </div>

            <div>
              <label for="sort-order" class=" block text-black mb-2">
                Sortieren:
              </label>
              <select id="sort-order" v-model="sortOrder"
                class="block w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-300 text-gray-800 dark:text-black shadow-sm">
                <option value="newest">Neueste Zitate zuerst</option>
                <option value="oldest">Älteste Zitate zuerst</option>
              </select>
            </div>
            <div class="flex justify-end mt-6">
              <button type="button" @click="resetFilters"
                class="bg-gray-500 shadow-md text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition duration-300">
                Reset
              </button>
              <button type="button" @click="toggleFilters"
                class="bg-blue-500 shadow-md ml-2 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition duration-300">
                Suchen
              </button>
            </div>
          </div>

        </form>
      </div>

      <div class="flex justify-center items-start mt-4">
        <div class="space-y-4 max-w-screen-md w-full">
          <div v-if="filteredQuotes.length > 0">
            <div v-for="quote in filteredQuotes" :key="quote.id">
              <Card :quote="quote" :is-quote-of-the-month="quote.isQuoteOfTheMonth" :is-editable="false" />
            </div>
          </div>
          <div v-else>
            <div class="min-h-screen bg-gray-50 flex justify-center items-center">
              <p class="text-xl text-gray-500">Keine Zitate gefunden</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
  <div v-if="isModalActive('tagModal')">
    <TagModal :pre-selected-tags="selectedItems.tags" @close="closeModal"
      @confirm="(tags) => confirmItem('tags', tags)" />
  </div>

  <div v-if="isModalActive('userModal')">
    <UserModal :pre-selected-users="selectedItems.users" @close="closeModal"
      @confirm="(users) => confirmItem('users', users)" />
  </div>

  <div v-if="isModalActive('businessUnitModal')">
    <BusinessUnitModal :pre-selected-business-units="selectedItems.businessUnits" @close="closeModal"
      @confirm="(businessUnits) => confirmItem('businessUnits', businessUnits)" />
  </div>
</template>


<script setup lang="ts">
import { useQuotes } from '~/composables/useQuotes';
const { openModal, closeModal, isModalActive, selectedItems, confirmItem, removeItem, resetValues } = useModal();
const quotesHelper = useQuotes();
const quotes = quotesHelper.quotes;

const searchQuery = ref('');
const showFilters = ref(false);

const sortOrder = ref<'newest' | 'oldest'>('newest');

const filteredQuotes = computed(() => {
  let result = quotes.value || [];

  if (searchQuery.value) {
  result = result.filter((quote) =>
    quote.quote?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    (quote.users?.vorname && quote.users?.nachname
      ? `${quote.users.vorname} ${quote.users.nachname}`
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase())
      : false) ||
    quote.quotes_tags?.some(
      (tag) => tag.tags?.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    ) ||
    quote.quotes_users?.some(
      (users) =>
        `${users.users?.vorname} ${users.users?.nachname}`
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase())
    ) ||
    quote.quotes_bus?.some(
      (bu) => bu.business_units?.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  );
}

if (selectedItems.tags.length) {
  result = result.filter((quote) =>
    selectedItems.tags.some(
        (tag) =>
          quote.quotes_tags?.some(
            (tags) => tags.tags?.name === tag.name
          )
      )
    );
}

  if (selectedItems.users.length) {
    result = result.filter((quote) =>
    selectedItems.users.some(
        (user) =>
          quote.quotes_users?.some(
            (quoteUser) =>
              `${quoteUser.users?.vorname} ${quoteUser.users?.nachname}` === `${user.vorname} ${user.nachname}`
          )
      )
    );
  }

  if (selectedItems.businessUnits.length) {
    result = result.filter((quote) =>
    selectedItems.businessUnits.some(
        (bu) =>
          quote.quotes_bus?.some(
            (bus) => bus.business_units?.name === bu.name
          )
      )
    );
  }

  if (result) {
    result = result.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return sortOrder.value === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }

  return result;
});



const toggleFilters = () => {
  showFilters.value = !showFilters.value;
};

const resetFilters = () => {
  resetValues()
  sortOrder.value = 'newest';
}

const activeFilterCount = computed(() => {
  return (
    selectedItems.tags.length +
    selectedItems.users.length +
    selectedItems.businessUnits.length
  );
});


onMounted(() => {
  quotesHelper.loadQuotes();
});

</script>
