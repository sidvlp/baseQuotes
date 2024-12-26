<template>
  <div class="min-h-screen bg-white-500 p-4">
    <div class="max-w-screen-md mx-auto">
      <form class="relative">
        <div class="flex items-center relative">
          <div class="flex-1">
            <input type="search" id="default-search" v-model="searchQuery"
              class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white-300 dark:placeholder-gray-400 text-black-100 dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Starte die Suche..." />
          </div>

                    <button
            type="button"
            @click="toggleFilters"
            :class="[
              'ms-2 p-2 shadow rounded-lg',
              showFilters ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
            ]"
          >
            <img src="../public/img/filter.png" alt="Filter Icon" class="w-5 h-5" />
          </button>

        </div>
        <div v-if="showFilters" class="mt-4 p-4 bg-white border border-gray-200 rounded-lg shadow">
          <div class="mb-4">
            <h3 class="font-semibold mb-2 text-black">Kollegen:</h3>
            <div class="flex flex-wrap gap-2 mb-2">
              <div v-for="user in selectedUsers"
                class="flex items-center bg-blue-500 text-white px-3 py-1 rounded text-sm">
                <span>{{ user }}</span>
                <button type="button" @click="removeUser(user)" class="ml-2 text-black hover:text-red-400">
                  &times;
                </button>
              </div>
            </div>
            <button type="button" @click="openUserModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
              Hinzufügen
            </button>
          </div>
          <div class="mb-4">
            <h3 class="font-semibold mb-2 text-black">Tags:</h3>
            <div class="flex flex-wrap gap-2 mb-2">
              <div v-for="tag in selectedTags" :key="tag"
                class="flex items-center bg-blue-500 text-white px-3 py-1 rounded text-sm">
                <span>{{ tag }}</span>
                <button @click="removeTag(tag)" class="ml-2 text-white hover:text-red-400">
                  &times;
                </button>
              </div>
            </div>
            <button @click="openTagModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
              Hinzufügen
            </button>
          </div>

          <div>
            <label for="date-range" class="font-semibold block text-sm text-black">
              Sortieren:
            </label>
            <input type="date" id="date-range"
              class="block w-full p-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white mt-2" />
          </div>
        </div>
      </form>
    </div>

    <div class="flex justify-center items-start mt-4">
      <div class="space-y-4 max-w-screen-md w-full">
        <div v-for="quote in filteredQuotes" :key="quote.id"
          class="bg-gray-100 border-gray-100 rounded-lg shadow-md shadowbg-gray-300 dark:border-gray-700 p-6">
          <div class="flex items-center ml-4">
            <img class="w-16 h-16 rounded-full shadow-lg mr-4" src="../public/img/profilep.png" alt="Profile" />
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

          <div class="mt-4 p-4 font-serif italic text-black">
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

          <div class="flex mt-6 pl-4">
            <div>
              <!--ToDo: Doppelten Code vermeiden durch bedingte Klassen, Like/Dislike in ToggleLike ändern-->
              
                <div v-if="!isLikedByUser(quote.quotes_likes)">
                  <button
                    @click="quotesStore.likeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                    class="w-16 px-4 py-2 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300  dark:focus:ring-blue-800 flex items-center justify-center">
                    <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                    <span class="text-black">{{ quote.likes || 0 }}</span>
                  </button>
                </div>


                <div v-else>
                  <button
                    @click="quotesStore.dislikeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                    class="w-16 px-4 py-2 bg-red-200 shadow-lg rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-300 dark:hover:bg-red-700 dark:focus:ring-red-800 flex items-center justify-center">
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
              <li v-for="comment in quote.comments" class="border p-2  rounded-lg bg-gray-50">
                <div class="flex items-center">
                  <img class="w-8 h-8 rounded-full shadow-lg mr-3" src="../public/img/profile.png" alt="Profile" />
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

            <div class="mt-4">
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



  <div v-if="isTagModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 w-96">
      <h2 class="text-xl font-bold mb-4">Tags für das Zitat auswählen</h2>
      <div class="grid grid-cols-2 gap-2 mb-4">
        <button v-for="tag in tags" :key="tag" @click="selectTag(tag)" :class="[
          'px-4 py-2 rounded-lg border text-sm',
          selectedTags.includes(tag)
            ? 'bg-blue-500 text-white border-blue-500'
            : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
        ]">
          {{ tag }}
        </button>
      </div>
      <div class="flex justify-end">
        <button @click="closeTagModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
          Abbrechen
        </button>
        <button @click="confirmTags" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Bestätigen
        </button>
      </div>
    </div>
  </div>

  <div v-if="isUserModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <UserModal :pre-selected-users="selectedUsers" @close="closeUserModal" @confirm="confirmUsers"/>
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

const selectedTags = ref<string[]>([]);
const selectedUsers = ref<User[]>([]);

const tags = ['Witzig', 'Inspirierend', 'Motivierend', 'Ironisch', 'Nachdenklich', 'Kurios'];

const selectTag = (tag: string) => {
  if (selectedTags.value.includes(tag)) {
    selectedTags.value = selectedTags.value.filter(t => t !== tag);
  } else {
    selectedTags.value.push(tag);
  }
};

const selectUser = (user: User) => {
  if (selectedUsers.value.includes(user)) {
    selectedUsers.value = selectedUsers.value.filter(t => t !== user);
  } else {
    selectedUsers.value.push(user);
  }
};

const openTagModal = () => {
  isTagModalOpen.value = true;
};

const openUserModal = () => {
    isUserModalOpen.value = true;
}

const closeUserModal = () => {
    isUserModalOpen.value = false;
}

const confirmUsers = (selectedUsers: User[]) => {
 
};

const closeTagModal = () => {
  isTagModalOpen.value = false;
};

const confirmTags = () => {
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
  if (!Array.isArray(quotes.value)) {
    return [];
  }

  const searchQueryLower = searchQuery.value.toLowerCase();
  const selectedTagsSet = new Set(selectedTags.value);

  return quotes.value.filter(quote => {
    const content = (quote.quote || '').toLowerCase();
    const tags = quote.tags || [];

    const matchesSearch = content.includes(searchQueryLower) ||
      tags.some(tag => tag.toLowerCase().includes(searchQueryLower));

    const matchesTags = selectedTags.value.length === 0 ||
      tags.some(tag => selectedTagsSet.has(tag));

    return matchesSearch && matchesTags;
  });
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
