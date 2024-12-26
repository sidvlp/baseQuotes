<template>
    <div class="mx-auto space-y-4 max-w-screen-md w-full bg-gray-100 border border-gray-200 rounded-lg shadow  p-6">
      <h2 class="underline text-xl font-bold mb-4 text-black">Zitat bearbeiten</h2>
      <form>
        <div>
          <textarea v-model="quoteText"
            class="w-full h-48 border rounded p-2 mb-4"></textarea>
        </div>
        <div class="mb-4">
          <div class="flex items-center">
            <h3 class="font-semibold underline mb-2 dark:text-black">Beteiligte Personen</h3>
            <button type="button" @click="openUserModal"
              class=" text-white  ml-1 mb-2 px-2 py-1 rounded-xl hover:bg-blue-700">
              <img src="../public/img/add2.png" alt="Filter Icon" class="w-8 h-8 shadow-md" />
            </button>
          </div>
          <div class="flex flex-wrap gap-2 mb-2">
            <span v-for="user in quote.quotes_users" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
              {{ `${user.users.vorname} ${user.users.nachname}` }}
              <button type="button" @click="removeUser(user)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>

        <div class="mb-4">
          <div class="flex items-center">
            <h3 class="font-semibold underline mb-2 dark:text-black">Tags</h3>
            <button type="button" @click="openTagModal"
              class=" text-white  ml-1 mb-2 px-2 py-1 rounded-xl hover:bg-blue-700">
              <img src="../public/img/add2.png" alt="Filter Icon" class="w-8 h-8 shadow-md" />
            </button>
          </div>
          <div class="flex flex-wrap gap-2 mb-2">
            <span v-for="tag in quote.tags" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
              {{ tag }}
              <button type="button" @click="removeTag(tag)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>
        <div class="flex space-x-2 justify-end">
            <button type="button" @click="closeModal"
            class="bg-red-500 shadow-md text-white px-4 py-2 rounded-xl hover:bg-green-600">
            Abbrechen
          </button>
          <button type="button" @click="saveQuote(quote)"
            class="bg-green-500 shadow-md text-white px-4 py-2 rounded-xl hover:bg-green-600">
            Speichern
          </button>
        </div>
      </form>
    </div>


<div type="button" v-if="isTagModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <TagModal :pre-selected-tags="quote.tags" @close="closeTagModal" @confirm="confirmTags"/>
</div>

<div  v-if="isUserModalOpen">
  <UserModal :pre-selected-users="quote.quotes_users" @close="closeUserModal" @confirm="confirmUsers" />
</div>
</template>

<script setup lang="ts">
const { quote } = defineProps(['quote']);
const emit = defineEmits(['close', 'confirm']);
console.log(quote);
const quoteStore = useQuotesStore();
const quoteText = ref(quote.quote);
const isTagModalOpen = ref(false);
const isUserModalOpen = ref(false);

const removeTag = (tag: string) => {
  quote.tags = quote.tags.filter((t: string) => t !== tag);
};

const removeUser = (user: User) => {
  console.log("yo");
  quote.quotes_users = quote.quotes_users.filter(
    (u: { user_id: number }) => u.user_id !== user.id
  );
};

const saveQuote = (quote : Quote) => {
 
  if (quoteText.value.trim() !== '') {
    quote.quote = quoteText.value.trim();
    quoteStore.updateQuote(quote);
    closeModal();
  }
 
}

const closeModal = () => {
    emit('close');
}

const openTagModal = () => {
    isTagModalOpen.value = true;
}

const closeTagModal = () => {
    isTagModalOpen.value = false;
}


const confirmTags = (selectedTags: string[]) => {
  quote.tags = selectedTags; 
  isTagModalOpen.value = false;
};

const openUserModal = () => {
    isUserModalOpen.value = true;
}

const closeUserModal = () => {
    isUserModalOpen.value = false;
}


const confirmUsers = (selectedUsers: User[]) => {
  const formattedUsers = selectedUsers.map(user => ({
    id: null,
    quote_id: quote.id,
    user_id: user.id,
    users: user, 
  }));

  quote.quotes_users = formattedUsers;
  console.log("Quote:", quote);
};

/* const removeUser = (user: User) => {
  q.value = selectedUsers.value.filter(u => u !== user);
}; */
</script>