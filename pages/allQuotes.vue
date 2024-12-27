<template>
  <div class="min-h-screen bg-white-500 p-4">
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
            showFilters ? 'bg-blue-600 shadow text-white hover:bg-blue-800' : 'bg-gray-200 shadow text-gray-700 hover:bg-blue-200'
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

    <div class="flex justify-center items-start mt-4">
      <div class="space-y-4 max-w-screen-md w-full">
        <div v-for="quote in filteredQuotes" :key="quote.id">
          
          <Card :quote="quote" />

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
</template>
<!-- <template>
  <div class="min-h-screen bg-white-500 p-4">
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
            showFilters ? 'bg-blue-600 shadow text-white hover:bg-blue-800' : 'bg-gray-200 shadow text-gray-700 hover:bg-blue-200'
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

    <div class="flex justify-center items-start mt-4">
      <div class="space-y-4 max-w-screen-md w-full">
        <div v-for="quote in filteredQuotes" :key="quote.id"
          class="bg-gray-50 border rounded-lg shadow-md p-6">
          <div class="flex items-center ">
            <img class="w-16 h-16 rounded-full shadow-lg mr-4" :src="userStore.user?.profile_image || '../public/img/profilep.png'" alt="Profile" />
            <div>
              <h5 class="text-xl font-serif font-medium text-black">

                {{ `${quote.users?.vorname} ${quote.users?.nachname}` || 'Name Placeholder' }}
              </h5>
              <span class="text-sm text-gray-500 dark:text-gray-400">
                {{ new Date(quote.created_at).toLocaleString('de-DE', {
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }) }}
              </span>
            </div>
          </div>

          <div class="ml-3  mt-6 font-serif italic text-black">
            <p>{{ quote.quote }}</p>
          </div>

          <div v-if="quote.tags && quote.tags.length" class="mt-2 flex flex-wrap gap-2 pl-4">
            <span v-for="tag in quote.tags" :key="tag"
              class="bg-gray-200  text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300">

              {{ tag }}
            </span>

          </div>

          <div v-if="quote.quotes_users && quote.quotes_users.length" class="mt-2 flex flex-wrap gap-2 pl-4">
            <span v-for="user in quote.quotes_users"
              class="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300">
              {{ `${user.users.vorname} ${user.users.nachname}` }}
            </span>

          </div>

          <div class="flex mt-4">
            <div>
              ToDo: Doppelten Code vermeiden durch bedingte Klassen, Like/Dislike in ToggleLike ändern

              <div v-if="!isLikedByUser(quote.quotes_likes)">
                <button
                  @click="quotesStore.likeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                  class="w-16 py-2 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300  dark:focus:ring-blue-800 flex items-center justify-center">
                  <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                  <span class="text-black">{{ quote.likes || 0 }}</span>
                </button>
              </div>


              <div v-else>
                <button
                  @click="quotesStore.dislikeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                  class="w-16 py-2 bg-red-200 shadow-lg rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-300 dark:hover:bg-red-700 dark:focus:ring-red-800 flex items-center justify-center">
                  <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                  <span class="text-white">{{ quote.likes || 0 }}</span>
                </button>
              </div>

            </div>
            <button @click="showComments(quote.id)"
              :class="['ml-2 w-16 px-4 py-2 rounded-xl hover:bg-blue-300   flex items-center justify-center', expandedComments.has(quote.id) ? 'bg-blue-200 shadow-lg text-white' : ' text-gray-700']">
              <img src="../public/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
              <span class="text-black">{{ quote.comments.length }}</span>
            </button>
          </div>

          <div v-if="expandedComments.has(quote.id)" class="mt-4">
            <ul class="space-y-2">
              <li v-for="comment in quote.comments" class=" p-2  rounded-lg bg-gray-50">
                <div class="flex items-center">
                  <img class="w-8 h-8 rounded-full shadow-lg mr-3" :src="userStore.user?.profile_image || '../public/img/profile.png'" alt="Profile" />
                  <div>
                    {{ `${comment.users?.vorname} ${comment.users?.nachname}` }} <span
                      class="text-xs text-gray-500 dark:text-gray-400">
                      {{ `- ` + new Date(comment.created_at).toLocaleString('de-DE', {
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      }) }}
                    </span>

                    <p class="text-gray-600 text-sm">{{ comment.content }}</p>

                  </div>
                </div>
              </li>
            </ul>

            <div class="mt-2">
              <textarea v-model="newComment[quote.id]" placeholder="Schreibe einen Kommentar..."
                class="w-full border p-2 rounded-lg mb-2"></textarea>
              <button @click="submitComment(quote.id)"
                class="bg-blue-400 shadow-md text-white px-4 py-2 rounded-2xl hover:bg-blue-600">Kommentar
                hinzufügen</button>
            </div>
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
</template> -->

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
const sortOrder = ref<'newest' | 'oldest'>('newest');

const selectedTags = ref<string[]>([]);
const selectedUsers = ref<User[]>([]);



const openTagModal = () => {
  isTagModalOpen.value = true;
};

const openUserModal = () => {
  isUserModalOpen.value = true;
}

const closeUserModal = () => {
  isUserModalOpen.value = false;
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

const removeTag = (tag: string) => {
  selectedTags.value = selectedTags.value.filter(t => t !== tag);
};

const removeUser = (user: User) => {
  selectedUsers.value = selectedUsers.value.filter(u => u !== user);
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
