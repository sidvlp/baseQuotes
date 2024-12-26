<template>
  <div class="min-h-screen  p-4">
    <div class="mx-auto space-y-4 max-w-screen-md w-full bg-gray-100 border border-gray-200 rounded-lg shadow  p-6">
      <h2 class="underline text-xl font-bold mb-4 text-black">Neues Zitat anlegen</h2>
      <form>
        <div>
          <textarea v-model="quoteText" placeholder="Zitat hier eingeben"
            class="w-full border rounded p-2 mb-4"></textarea>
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
            <span v-for="user in selectedUsers" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
              {{ `${user.vorname} ${user.nachname}` }}
              <button @click="removeUser(user)" class="ml-2 text-white hover:text-red-400">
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
            <span v-for="tag in selectedTags" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
              {{ tag }}
              <button @click="removeTag(tag)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>
        <div class="flex justify-end">
          <button type="button" @click="validateAndOpenConfModal"
            class="bg-green-500 shadow-md text-white px-4 py-2 rounded-xl hover:bg-green-600">
            Anlegen
          </button>
        </div>
      </form>
    </div>

    <div v-if="isTagModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-xl font-bold mb-4">Tags für das Zitat auswählen</h2>
        <div class="grid grid-cols-2 gap-2 mb-4">
          <button v-for="tag in tags" :key="tag" @click="toggleTag(tag)"
            :class="['px-4 py-2 rounded-lg border text-sm', selectedTags.includes(tag) ? 'bg-blue-500 text-white border-blue-500' : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300']">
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
      <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-xl font-bold mb-4">Verlinke die beteiligten Personen</h2>
        <div class="grid grid-cols-2 gap-2 mb-4">
          <button v-for="user in users" @click="toggleUser(user)" :class="[
            'px-4 py-2 rounded-lg border text-sm',
            selectedUsers.includes(user)
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
          ]">
            {{ `${user.vorname} ${user.nachname}` }}
          </button>
        </div>
        <div class="flex justify-end">
          <button @click="closeUserModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
            Abbrechen
          </button>
          <button @click="confirmUsers" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Bestätigen
          </button>
        </div>
      </div>
    </div>

    <div v-if="isConfirmationModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white rounded-lg p-6 w-80">
        <template v-if="postSuccess">
          <h3 class="text-lg font-semibold mb-4">Erfolg!</h3>
          <p class="text-sm text-gray-600 mb-6">Zitat erfolgreich gepostet.</p>
          <div class="flex justify-end">
            <button @click="closeConfModal" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              OK
            </button>
          </div>
        </template>
        <template v-else>
          <h3 class="text-lg font-semibold mb-4">Zitat posten?</h3>
          <p class="text-sm text-gray-600 mb-6">Sind Sie sicher, dass Sie das Zitat posten möchten?</p>
          <div class="flex justify-end">
            <button @click="closeConfModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
              Abbrechen
            </button>
            <button @click="submitQuote" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Ja, posten
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">



const userStore = useUserStore();
const quotesStore = useQuotesStore();

const quoteText = ref('');
const isTagModalOpen = ref(false);
const selectedTags = ref<string[]>([]);
const isConfirmationModalOpen = ref(false);
const postSuccess = ref(false);
const users = userStore.allUsers;
const tags = ['Witzig', 'Inspirierend', 'Motivierend', 'Ironisch', 'Nachdenklich', 'Kurios'];

const isUserModalOpen = ref(false);
const selectedUsers = ref<User[]>([]);

const validateAndOpenConfModal = () => {
  if (quoteText.value.trim() === '') {
    alert('Bitte geben Sie ein Zitat ein.');
    return;
  }
  isConfirmationModalOpen.value = true;
};

const cancelForm = () => {
  quoteText.value = '';
  selectedTags.value = [];
  selectedUsers.value = [];
};

const submitQuote = async () => {
  // console.log(selectedUsers.value);
  if (quoteText.value.trim() !== '') {
    const quote: QuoteData = {
      userId: userStore.user?.id,
      quote: quoteText.value,
      tags: selectedTags.value,
      users: selectedUsers.value
    };
    quotesStore.postQuote(quote);
    postSuccess.value = true;
    quotesStore.loadQuotes();
    cancelForm();
  }
};

const toggleTag = (tag: string) => {
  if (selectedTags.value.includes(tag)) {
    selectedTags.value = selectedTags.value.filter(t => t !== tag);
  } else {
    selectedTags.value.push(tag);
  }
};

const toggleUser = (user: User) => {
  if (selectedUsers.value.includes(user)) {
    selectedUsers.value = selectedUsers.value.filter(t => t !== user);
  } else {
    selectedUsers.value.push(user);
  }
};
//ToDo: Boolean anstatt 2 methoden zum öffnen und schließen
const removeTag = (tag: string) => {
  selectedTags.value = selectedTags.value.filter(t => t !== tag);
};

const removeUser = (user: User) => {
  selectedUsers.value = selectedUsers.value.filter(u => u !== user);
};

const openTagModal = () => {
  isTagModalOpen.value = true;
};

const closeTagModal = () => {
  isTagModalOpen.value = false;
};

const openUserModal = () => {
  isUserModalOpen.value = true;
};

const closeUserModal = () => {
  isUserModalOpen.value = false;
};

const confirmTags = () => {
  closeTagModal();
};

const confirmUsers = () => {
  closeUserModal();
};


const closeConfModal = () => {
  isConfirmationModalOpen.value = false;
  postSuccess.value = false;
};

/* onMounted(async() => {
  try {
    users.value = await userStore.getAllUsers();
  } catch (error) {
    console.error('Error loading users:', error);
  }
})
  */


onMounted(async () => {

  userStore.getAllUsers();

});
</script>
