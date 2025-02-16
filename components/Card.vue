<template>
  <div class="flex justify-center items-start mb-4">
    <div class="space-y-4 max-w-screen-md w-full">
      <div class="bg-white border rounded-lg shadow-md p-6">
        <div class="flex justify-between">
          <div class="flex items-center">
            <img class="w-16 h-16 rounded-full shadow-lg mr-4" :src="quote.users?.profile_image || '/img/profile.png'"
              alt="Profile" />
            <div>
              <h5 class="text-xl font-serif font-medium text-black">
                {{ `${quote.users?.vorname} ${quote.users?.nachname}` }}
              </h5>
              <span class="text-sm text-gray-500 dark:text-gray-400">
                {{ new Date(quote.created_at).toLocaleString('de-DE', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }) }}
              </span>
            </div>
          </div>
          <div>

          </div>
          <div v-if="isQuoteOfTheMonth && isEditable">
            <div class="flex justify-between items-center mb-6 ">
              <div class="bg-yellow-300 text-black text-sm px-3 py-1 rounded-full">
                Zitat des Monats
              </div>
            </div>
          </div>

          <div v-if="isQuoteOfTheMonth && !isEditable">
            <div class="flex justify-between items-center mb-6 ">
              <div class="bg-yellow-300 text-black text-sm px-3 py-1 rounded-full">
                Zitat des Monats
              </div>
            </div>
          </div>

          <div v-if="!isQuoteOfTheMonth && isEditable">
            <span class="flex items-center ">
              <button type="button" @click="openEditModal" class="hover:bg-blue-200  mr-4 rounded">
                <img src="../public/img/edit.png" alt="Edit" class="h-6 w-6 " />
              </button>
              <button type="button" @click="openDeleteModal" class="hover:bg-red-200 rounded">
                <img src="../public/img/delete.png" alt="Delete" class="h-6 w-6 " />
              </button>

            </span>
          </div>



        </div>



        <div class="mt-4 p-4 font-serif text-lg italic text-black">
          <p>"{{ quote.quote }}"</p>
        </div>

        <div v-if="quote.quotes_tags && quote.quotes_tags.length" class="mt-2 ml-3 flex flex-wrap gap-2">
          <span v-for="tag in quote.quotes_tags" :key="tag"
            class="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300">
            {{ `${tag.tags.name}` }}
          </span>
        </div>

        <div v-if="quote.quotes_users && quote.quotes_users.length" class="mt-2 ml-3 flex flex-wrap gap-2">
          <span v-for="user in quote.quotes_users"
            class="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300">
            {{ `${user.users.vorname} ${user.users.nachname}` }}
          </span>
        </div>

        <div v-if="quote.quotes_bus && quote.quotes_bus.length" class="mt-2 ml-3 flex flex-wrap gap-2">
          <span v-for="businessUnit in quote.quotes_bus"
            class="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full dark:bg-gray-600 dark:text-gray-300">
            {{ `${businessUnit.business_units.name}` }}
          </span>
        </div>

        <div class="flex mt-6">
          <div v-if="quote.quotes_likes && !isQuoteOfTheMonth">
            <div v-if="!isLikedByUser(quote.quotes_likes)">
              <button
                @click="quotesHelper.likeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                class="w-16 py-2 rounded-lg hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-600 flex items-center justify-center">
                <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                <span class="text-black">{{ quote.likes || 0 }}</span>
              </button>
            </div>

            <div v-else>
              <button
                @click="quotesHelper.dislikeQuote(quote.id, userStore.user && userStore.user.id ? userStore.user.id : 0)"
                class="w-16 py-2 bg-red-200 shadow-lg rounded-xl hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-300 dark:hover:bg-green-700 dark:focus:ring-green-800 flex items-center justify-center">
                <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
                <span class="text-blakc">{{ quote.likes || 0 }}</span>
              </button>
            </div>
          </div>

          <div v-else>
            <button class="w-16 py-2 rounded-xl cursor-not-allowed flex items-center justify-center" disabled>
              <img src="../public/img/like.png" alt="Like" class="h-6 w-6 mr-2" />
              <span class="text-black">{{ quote.likes || 0 }}</span>
            </button>
          </div>


          <button @click="showComments(quote.id)"
            :class="['ml-2 w-16 px-4 py-2 rounded-xl hover:bg-blue-300 flex items-center justify-center', expandedComments.has(quote.id) ? 'bg-blue-200 shadow-lg text-white' : ' text-gray-700']">
            <img src="../public/img/comment.png" alt="Kommentare" class="h-6 w-6 mr-2" />
            <span class="text-black">{{ quote.comments.length }}</span>
          </button>
        </div>

        <div v-if="expandedComments.has(quote.id)" class="mt-6">

          <ul class="space-y-2">
            <li v-for="comment in quote.comments" class="p-2 rounded-lg bg-gray-50">
              <div class="flex items-center">
                <img class="w-8 h-8 rounded-full shadow-lg mr-3"
                  :src="comment.users?.profile_image || '../public/img/profile.png'" alt="Profile" />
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
          <div v-if="isEmojiPickerOpen"
            class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <NuxtEmojiPicker :hide-search="false" theme="light" @select="onSelectEmoji" />
          </div>

          <div v-if="!isQuoteOfTheMonth">
            <div
              class="flex items-center mt-4 border rounded-lg p-2 shadow-sm bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500">
              <button type="button" @click="openEmojiPicker" class="p-2 rounded-full hover:bg-gray-200">
                <img src="../public/img/emojiadd.png" alt="Emoji Picker" class="h-6 w-6" />
              </button>

              <div class="h-6 w-px bg-gray-300 mx-3"></div>

              <textarea v-model="newComment[quote.id]" placeholder="Schreibe einen Kommentar..."
                class="flex-1 border-none bg-transparent focus:outline-none focus:ring-0"></textarea>
            </div>

            <div class="mt-2 flex">
              <button @click="submitComment(quote.id)"
                class=" text-white px-4 py-2 rounded-2xl hover:bg-blue-700 bg-primaryBlue shadow-md">
                Kommentar hinzufügen
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>

  <div v-if="isEditModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <EditModal :quote="quote" @close="closeEditMOdal" />
  </div>

  <div v-if="isDeleteModalOpen">
    <DeleteModal :quote="quote" @close="closeDeleteModal" />
  </div>
</template>


<script setup lang="ts">
const { quote, isEditable, isQuoteOfTheMonth } = defineProps(['quote', 'isEditable', 'isQuoteOfTheMonth']);


const expandedComments = ref<Set<number>>(new Set());
const isEditModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const newComment = ref<Record<number, string>>({});
const userStore = useUserStore()
const quotesHelper = useQuotes();
const commentsHelper = useComments();
const isEmojiPickerOpen = ref(false);

const openEmojiPicker = () => {
  isEmojiPickerOpen.value = true;
};

const onSelectEmoji = (emoji) => {
  console.log(emoji);
  const comment = newComment.value[quote.id] || '';
  newComment.value[quote.id] = comment + emoji?.i;

  isEmojiPickerOpen.value = false;
};


const openEditModal = () => {
  isEditModalOpen.value = true;
};

const closeEditMOdal = () => {
  isEditModalOpen.value = false;
};

const openDeleteModal = () => {
  isDeleteModalOpen.value = true;
};

const closeDeleteModal = () => {
  isDeleteModalOpen.value = false;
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
    commentsHelper.submitComment(quoteId, comment, userStore.user?.id);
    newComment.value[quoteId] = '';
    quotesHelper.loadQuotes();
  }
} 
</script>
