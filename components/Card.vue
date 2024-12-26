<template>
  <div class="flex justify-center items-start mt-4">
    <div class="space-y-4 max-w-screen-md w-full">
      <div class="bg-gray-100 border-gray-100 rounded-lg shadow-md shadowbg-gray-300 dark:border-gray-700 p-6">
        <div class="flex items-center ml-4 justify-between">
          <div class="flex items-center">
            <img class="w-16 h-16 rounded-full shadow-lg mr-4" src="../public/img/profile.png" alt="Profile" />
            <div>
              <h5 class="text-xl font-serif font-medium text-black">
                {{ `${quote.users?.vorname} ${quote.users?.nachname}` }}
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

          <div v-if="isEditable">
            <span>
              <button @click="openEditModal">
                <img src="../public/img/edit.png" alt="Edit" class="h-6 w-6 mr-2" />
              </button>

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
            <div v-if="quote.quotes_likes">
              <div v-if="!isLikedByUser(quote.quotes_likes)">
                <button
                  @click="quotesStore.likeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                  class="w-16 px-4 py-2 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 flex items-center justify-center">
                  <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                  <span class="text-black">{{ quote.likes || 0 }}</span>
                </button>
              </div>
              <div v-else>
                <button
                  @click="quotesStore.dislikeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                  class="w-32 px-4 py-2 bg-red-800 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800 flex items-center justify-center">
                  <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                  <span class="text-white">{{ quote.likes || 0 }}</span>
                </button>
              </div>
            </div>

            <div v-else>
              <button class="w-16 px-4 py-2 rounded-lg cursor-not-allowed flex items-center justify-center" disabled>
                <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                <span class="text-black">{{ quote.likes || 0 }}</span>
              </button>
            </div>
          </div>
          <div v-if="quote.comments.length > 0">
            <button @click="showComments(quote.id)"
              class="ml-2 w-16 px-4 py-2 rounded-xl hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 flex items-center justify-center">
              <img src="../public/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
              <span class="text-black">{{ quote.comments.length }}</span>
            </button>
          </div>
          <div v-else>
            <button
              class="ml-2 w-16 px-4 py-2 rounded-xl hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 flex items-center justify-center">
              <img src="../public/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
              <span class="text-black">{{ quote.comments.length }}</span>
            </button>
          </div>
        </div>


        <div v-if="expandedComments.has(quote.id)" class="mt-4">
          <ul class="space-y-2">
            <li v-for="comment in quote.comments" class="border p-2 rounded-lg bg-gray-50">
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
          <div v-if="quote.quotes_likes">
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

  <div v-if="isEditModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <EditModal :quote="quote" @close="closeEditMOdal" />
  </div>
</template>

<script setup lang="ts">
const { quote, isEditable } = defineProps(['quote', 'isEditable']);

//console.log("Q:", quote);
const expandedComments = ref<Set<number>>(new Set());
const isTagModalOpen = ref(false);
const isEditModalOpen = ref(false);
const selectedTags = ref<string[]>([]);
const selectedUsers = ref<User[]>([]);
const newComment = ref<Record<number, string>>({});
const userStore = useUserStore()
const quotesStore = useQuotesStore();
const commentsStore = useCommentsStore();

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

const openEditModal = () => {
  isEditModalOpen.value = true;
};

const closeEditMOdal = () => {
  isEditModalOpen.value = false;
};

const openTagModal = () => {
  isTagModalOpen.value = true;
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





const showComments = (quoteId: number) => {
  if (expandedComments.value.has(quoteId)) {
    expandedComments.value.delete(quoteId);
  } else {
    expandedComments.value.add(quoteId);
  }
};

const isLikedByUser = (quotesLikes: QuotesLikes[]) => {
  // console.log(quotesLikes);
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
</script>
