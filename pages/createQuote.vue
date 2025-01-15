<template>
    <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
  <div class="min-h-screen p-6 bg-gray-50">
    <div class="max-w-screen-md mx-auto space-y-6 bg-white border border-gray-200 rounded-lg shadow-lg p-8">
      <h2 class="text-3xl font-semibold font-crimson text-black mb-6 flex items-center">
  Neues Zitat anlegen
 
</h2>

      <form>
        <div class="mb-6">
          <textarea v-model="quoteText" placeholder="Zitat hier eingeben"
            class="w-full border border-gray-300 rounded-lg p-4 mb-4 text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
        </div>
        <div class="font-crimson text-xl">
        <div class="mb-6">
          <div class="flex items-center justify-between">
            <h3 class="font-semibold  dark:text-black">
              Beteiligte Personen <span class="text-gray-500 text-sm">(Optional)</span>
            </h3>
            <button type="button" @click="openUserModal"
              class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
              <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
            </button>
          </div>
          <div class="flex flex-wrap gap-2 mt-2">
            <span v-for="user in selectedUsers" :key="user.id"
            class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              {{ `${user.vorname} ${user.nachname}` }}
              <button @click="removeUser(user)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>

        <div class="mb-6">
          <div class="flex items-center justify-between">
            <h3 class="font-semibold  dark:text-black">Tags <span class="text-gray-500 text-sm">(Optional)</span>
            </h3>
            <button type="button" @click="openTagModal"
              class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
              <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
            </button>
          </div>
          <div class="flex flex-wrap text-lg gap-2 mt-2">
            <span v-for="tag in selectedTags" :key="tag"  class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              {{ tag }}
              <button @click="removeTag(tag)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>

        <div class="mb-6">
          <div class="flex items-center justify-between">
            <h3 class="font-semibold  dark:text-black">
              Abteilung <span class="text-gray-500 text-sm">(Optional)</span>
            </h3>
            <button type="button" @click="openBusinessUnitModal"
              class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
              <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
            </button>
          </div>
          <div class="flex flex-wrap gap-2 mt-2">
            <span v-for="businessUnit in selectedBusinessUnits" :key="businessUnit.id"
            class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              {{ `${businessUnit.name}` }}
              <button @click="removeBusinessUnit(businessUnit)" class="ml-2 text-white hover:text-red-400">
                &times;
              </button>
            </span>
          </div>
        </div>

        <div class="flex justify-end mt-6">
          <button type="button" @click="validateAndOpenConfModal"
            class="bg-blue-500 shadow-md text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300">
            Anlegen
          </button>
</div>
</div>
      </form>
    </div>


    <div v-if="isTagModalOpen">
      <TagModal :pre-selected-tags="selectedTags" @close="closeTagModal" @confirm="confirmTags" />
    </div>

    <div v-if="isUserModalOpen">
        <UserModal :pre-selected-users="selectedUsers" @close="closeUserModal" @confirm="confirmUsers" />
    </div>

    <div v-if="isBusinessUnitModalOpen">
  <BusinessUnitModal :pre-selected-business-units="selectedBusinessUnits" @close="closeBusinessUnitModal" @confirm="confirmBusinessUnits" />
</div>

    <div v-if="isConfirmationModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white rounded-lg p-6 w-80">
        <template v-if="postSuccess">
          <h3 class="text-lg font-semibold mb-4">Erfolg!</h3>
          <p class="text-sm text-gray-600 mb-6">Zitat erfolgreich gepostet.</p>
          <div class="flex justify-end">
            <button @click="closeConfModal"
              class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
              OK
            </button>
          </div>
        </template>
        <template v-else>
  <h3 class="text-lg font-semibold mb-4 flex items-center">
    Zitat posten? 
    <span class="ml-2 relative group">
      <img src="../public/img/info.png" alt="Info Icon" class="w-5 h-5 cursor-pointer">
      <span
        class="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-gray-800 text-white text-sm rounded-lg px-4 py-2 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-0 transition-all duration-200">
        Das Zitat wird hier und in dem Slack-Channel, 'Zitatesammlung' gepostet.
      </span>
    </span>
  </h3>
  <p class="text-sm text-gray-600 mb-6">Sind Sie sicher, dass Sie das Zitat posten möchten?</p>
  <div class="flex justify-end">
    <button @click="closeConfModal"
      class="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 mr-2 transition duration-200">
      Abbrechen
    </button>
    <button @click="submitQuote"
      class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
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
const isBusinessUnitModalOpen = ref(false);
const isUserModalOpen = ref(false);
const selectedUsers = ref<User[]>([]);
  const selectedBusinessUnits = ref<BusinessUnit[]>([]);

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
  selectedBusinessUnits.value = [];
};

const submitQuote = async () => {
  if (quoteText.value.trim() !== '') {
    const quote: QuoteData = {
      userId: userStore.user?.id,
      quote: quoteText.value,
      tags: selectedTags.value,
      users: selectedUsers.value,
      departments: selectedBusinessUnits.value,
      emails : null
    };
    quotesStore.postQuote(quote);
    postSuccess.value = true;
    quotesStore.loadQuotes();
    cancelForm();
  }
};

const openBusinessUnitModal = () => {
    isBusinessUnitModalOpen.value = true;
}

const closeBusinessUnitModal = () => {
    isBusinessUnitModalOpen.value = false;
}





const removeTag = (tag: string) => {
  selectedTags.value = selectedTags.value.filter(t => t !== tag);
};

const removeUser = (user: User) => {
  selectedUsers.value = selectedUsers.value.filter(u => u !== user);
};

const removeBusinessUnit = (businessUnit: BusinessUnit) => {
  selectedBusinessUnits.value = selectedBusinessUnits.value.filter(bu => bu !== businessUnit);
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

const confirmTags = (tags : string[]) => {
  selectedTags.value = tags;
  closeTagModal();
};

const confirmUsers = (users : User[]) => {
  selectedUsers.value = users;
  closeUserModal();
};

const confirmBusinessUnits = (businessUnits: BusinessUnit[]) => {
  selectedBusinessUnits.value = businessUnits;
};


const closeConfModal = () => {
  isConfirmationModalOpen.value = false;
  postSuccess.value = false;
};

onMounted(async () => {
  userStore.getAllUsers();
});
</script>
