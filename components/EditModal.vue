<template>
    <head>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap" rel="stylesheet">
</head>
  <div class="mx-auto space-y-4 font-crimson max-w-screen-md w-full bg-gray-100 border border-gray-200 rounded-lg shadow  p-6">
    <h2 class="underline text-2xl  font-bold mb-4 text-black">Zitat bearbeiten</h2>
    <form>
      <div>
        <textarea v-model="quoteText" class="w-full h-48 border text-xl rounded p-2 mb-4"></textarea>
      </div>
      <div class="mb-6">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-xl dark:text-black">
            Beteiligte Personen <span class="text-gray-500 text-sm">(Optional)</span>
          </h3>
          <button type="button" @click="openUserModal"
          class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
          <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
          </button>
        </div>
        <div class="flex flex-wrap gap-2 mt-2">
          <span v-for="user in quote.quotes_users"
            class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
            {{ `${user.users.vorname} ${user.users.nachname}` }}
            <button type="button" @click="removeUser(user)" class="ml-2 text-white hover:text-red-400">
              &times;
            </button>
          </span>
        </div>
      </div>

      <div class="mb-6">

        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-xl dark:text-black">Tags <span class="text-gray-500 text-sm">(Optional)</span>
          </h3>
          <button type="button" @click="openTagModal"
          class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
          <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
          </button>
        </div>
        <div class="flex flex-wrap gap-2 mt-2">
          <span v-for="tag in quote.tags" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
            {{ tag }}
            <button type="button" @click="removeTag(tag)" class="ml-2 text-white hover:text-red-400">
              &times;
            </button>
          </span>
        </div>
      </div>

      <div class="mb-6">

        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-xl dark:text-black">Abteilung <span
              class="text-gray-500 text-sm">(Optional)</span>
          </h3>
          <button type="button" @click="openBusinessUnitModal"
          class=" text-white px-4 py-2 rounded-lg hover:bg-blue-200">
          <img src="../public/img/add.png" alt="Filter Icon" class="w-6 h-6" />
          </button>
        </div>
        <div class="flex flex-wrap gap-2 mt-2">
          <span v-for="businessUnit in quote.quotes_bus" class="bg-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
            {{ businessUnit.business_units.name }}
            <button type="button" @click="removeBusinessUnit(businessUnit)" class="ml-2 text-white hover:text-red-400">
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
          class="bg-blue-500 shadow-md text-white px-4 py-2 rounded-xl hover:bg-green-600">
          Speichern
        </button>
      </div>
    </form>
  </div>


  <div v-if="isTagModalOpen">
    <TagModal :pre-selected-tags="quote.tags" @close="closeTagModal" @confirm="confirmTags" />
  </div>

  <div v-if="isUserModalOpen">
    <UserModal :pre-selected-users="quote.quotes_users" @close="closeUserModal" @confirm="confirmUsers" />
  </div>

<div v-if="isBusinessUnitModalOpen">
  <BusinessUnitModal :pre-selected-business-units="quote.quotes_bus" @close="closeBusinessUnitModal" @confirm="confirmBusinessUnits" />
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
const isBusinessUnitModalOpen = ref(false);



const removeTag = (tag: string) => {
  quote.tags = quote.tags.filter((t: string) => t !== tag);
};

const removeUser = (user: User) => {
  console.log("yo");
  quote.quotes_users = quote.quotes_users.filter(
    (u: { id: number }) => u.id !== user.id
  );
};

const removeBusinessUnit = (businessUnit: BusinessUnit) => {
  console.log("yo", businessUnit);
  quote.quotes_bus = quote.quotes_bus.filter(
    (bu: { id: number }) => bu.id !== businessUnit.id
  );
};

const saveQuote = (quote: Quote) => {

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
  console.log("users:", selectedUsers);
  const formattedUsers = selectedUsers.map(user => ({
    id: null,
    quote_id: quote.id,
    user_id: user.id,
    users: user,
  }));

  quote.quotes_users = formattedUsers;
  console.log("Quote:", quote);
};

const openBusinessUnitModal = () => {
  isBusinessUnitModalOpen.value = true;
}

const closeBusinessUnitModal = () => {
  isBusinessUnitModalOpen.value = false;
}


const confirmBusinessUnits = (businessUnits: BusinessUnit[]) => {
  const formatedUnits = businessUnits.map(businessUnits => ({
    id: null,
    bu_id: businessUnits.id,
    quote_id: quote.id,
    business_units: businessUnits,
  }));

  quote.quotes_bus = formatedUnits;
  console.log("Quote:", quote);
};

/* const removeUser = (user: User) => {
  q.value = selectedUsers.value.filter(u => u !== user);
}; */
</script>