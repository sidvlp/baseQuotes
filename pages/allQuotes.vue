<template>
 <div class=" bg-gray-50">
  <div class="bg-gray-200  shadow-lg p-6 max-w-3xl mx-auto">

    <div class="max-w-screen-md mx-auto">
      <form class="relative">
        <div class="flex items-center relative">
          <div class="flex-1">
            <input type="search" id="default-search" v-model="searchQuery"
              class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg  bg-white-300 dark:placeholder-gray-400 text-black-100"
              placeholder="Starte die Suche..." />
          </div>

          <button type="button" @click="toggleFilters" :class="[
            'ms-2 p-2 shadow rounded-lg',
            showFilters ? 'bg-blue-600 shadow text-white hover:bg-blue-800' : 'bg-gray-400 shadow text-gray-700 hover:bg-blue-200'
          ]">
            <img src="../public/img/filter.png" alt="Filter Icon" class="w-5 h-5" />
          </button>

        </div>
        <div v-if="showFilters"
          class="mt-4 p-6 bg-gray-100 border rounded-lg shadow">
          <div class="mb-6">
            <h3 class=" text-black">Beteiligte Kollegen:</h3>
            <div class="flex flex-wrap gap-3">
              <div v-for="user in selectedUsers" :key="user.id"
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                <span>{{ `${user.vorname} ${user.nachname}` }}</span>
                <button type="button" @click="removeUser(user)" class="text-gray-500 hover:text-red-500">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openUserModal"
              class="mt-4 bg-blue-300 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
              Hinzufügen
            </button>
          </div>

          <div class="mb-6">
            <h3 class="text-black">Tags:</h3>
            <div class="flex flex-wrap gap-3">
              <div v-for="tag in selectedTags" :key="tag"
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                <span>{{ tag }}</span>
                <button @click="removeTag(tag)" class="text-gray-500 hover:text-red-500">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openTagModal"
              class="mt-4 bg-blue-300 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
              Hinzufügen
            </button>
          </div>

          <div class="mb-6">
            <h3 class="text-black">Abteilung:</h3>
            <div class="flex flex-wrap gap-3">
              <div v-for="businessUnit in selectedBusinessUnits" :key="businessUnit.id"
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 mt-4 rounded-full text-sm flex items-center gap-2">
                <span>{{ businessUnit.name }}</span>
                <button @click="removeBusinessUnit(businessUnit)" class="text-gray-500 hover:text-red-500">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openBusinessUnitModal"
              class="mt-4 bg-blue-300 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
              Hinzufügen
            </button>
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
        </div>

      </form>
    </div>

    <div class="flex justify-center  items-start mt-4">
      <div class="space-y-4 max-w-screen-md w-full">
        <div v-for="quote in filteredQuotes" :key="quote.id">
          
          <Card :quote="quote" />

        </div>
      </div>
    </div>
  </div>
  </div>




  <div v-if="isTagModalOpen">
    <TagModal :pre-selected-tags="selectedTags" @close="closeTagModal" @confirm="confirmTags"/>
  </div>

  <div v-if="isUserModalOpen">
    <UserModal :pre-selected-users="selectedUsers" @close="closeUserModal" @confirm="confirmUsers" />
  </div>

  <div v-if="isBusinessUnitsOpen">
    <BusinessUnitModal :pre-selected-business-units="selectedBusinessUnits" @close="closeBusinessUnitModal" @confirm="confirmBusinessUnitModal" />
  </div>
</template>


<script setup lang="ts">

const userStore = useUserStore()
const quotesStore = useQuotesStore();
const commentsStore = useCommentsStore();
const quotes = quotesStore.quotes;
const newComment = ref<Record<number, string>>({});

const searchQuery = ref('');
const showFilters = ref(false);

//Kommentar-Component erstellen
const expandedComments = ref<Set<number>>(new Set());
const isTagModalOpen = ref(false);
const isUserModalOpen = ref(false);
const isBusinessUnitsOpen = ref(false);
const sortOrder = ref<'newest' | 'oldest'>('newest');

const selectedTags = ref<string[]>([]);
const selectedUsers = ref<User[]>([]);
  const selectedBusinessUnits = ref<BusinessUnit[]>([]);



const openTagModal = () => {
  isTagModalOpen.value = true;
};

const openUserModal = () => {
  isUserModalOpen.value = true;
}

const closeUserModal = () => {
  isUserModalOpen.value = false;
}

const openBusinessUnitModal = () => {
  isBusinessUnitsOpen.value = true;
}

const closeBusinessUnitModal = () => {
  isBusinessUnitsOpen.value = false;
}

const confirmUsers = (users: User[]) => {
  selectedUsers.value = users;
};

const closeTagModal = () => {
  isTagModalOpen.value = false;
};

const confirmTags = (tags: string[]) => {
  selectedTags.value = tags;
  // console.log('Ausgewählte Tags:', selectedTags.value);

  closeTagModal();
};

const confirmBusinessUnitModal = (businessUnits: BusinessUnit[]) => {
  selectedBusinessUnits.value = businessUnits;
  // console.log('Ausgewählte Tags:', selectedTags.value);

  closeBusinessUnitModal();
};

const removeTag = (tag: string) => {
  selectedTags.value = selectedTags.value.filter(t => t !== tag);
};

const removeUser = (user: User) => {
  selectedUsers.value = selectedUsers.value.filter(u => u !== user);
};

const removeBusinessUnit = (businessUnit: BusinessUnit) => {
  selectedBusinessUnits.value = selectedBusinessUnits.value.filter(bu => bu !== businessUnit);
};


const filteredQuotes = computed(() => {
  let result = quotes.value;

  // Filter by search query
  if (searchQuery.value) {
    result = result.filter((quote) =>
      quote.quote?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Filter by tags
  if (selectedTags.value.length) {
    result = result.filter((quote) =>
      selectedTags.value.every((tag) => quote.tags?.includes(tag))
    );
  }

  // Filter by selected users
  if (selectedUsers.value.length) {
    result = result.filter((quote) =>
      selectedUsers.value.some(
        (user) =>
          `${quote.users?.vorname} ${quote.users?.nachname}` ===
          `${user.vorname} ${user.nachname}`
      )
    );
  }

 /*  result = result.sort((a, b) => {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return sortOrder.value === 'newest' ? dateB - dateA : dateA - dateB;
  }); */

  return result;
});


const toggleFilters = () => {
  showFilters.value = !showFilters.value;
};

const showComments = (quoteId: number) => {
  if (expandedComments.value.has(quoteId)) {
    expandedComments.value.delete(quoteId);
  } else {
    expandedComments.value.add(quoteId);
  }
};

const isLikedByUser = (quotesLikes: QuotesLikes[]) => {
  // console.log("ql:",quotesLikes);
  return quotesLikes.some(like => like.user_id === userStore.user?.id);

}

async function submitComment(quoteId: number) {
  const comment = newComment.value[quoteId]?.trim();
  if (comment) {
    commentsStore.submitComment(quoteId, comment, userStore.user?.id);
    newComment.value[quoteId] = '';
    quotesStore.loadQuotes();
  }
}


onMounted(() => {
  quotesStore.loadQuotes();
});

</script>
