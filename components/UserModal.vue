<template>
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-96">
            <h2 class="text-xl font-bold mb-4">Verlinke die beteiligten Personen</h2>
            <div class="grid grid-cols-2 gap-2 mb-4">
                <button v-for="user in users" @click="toggleUser(user)" :class="[
                    'px-4 py-2 rounded-lg border text-sm',
                    selectedUsers.some(selected => selected.id === user.id)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
                    ]"
                    >
                    {{ `${user.vorname} ${user.nachname}` }}
                </button>
            </div>
            <div class="flex justify-end">
                <button @click="closeModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
                    Abbrechen
                </button>
                <button @click="confirmUsers" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Bestätigen
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const userStore = useUserStore();

const emit = defineEmits(['close', 'confirm']);
const selectedUsers = ref<User[]>([]);
const users = userStore.allUsers;
const { preSelectedUsers } = defineProps<{ preSelectedUsers?: User[] }>();



onMounted(() => {
if(preSelectedUsers){
    console.log("pres", preSelectedUsers);
 selectedUsers.value = preSelectedUsers.map(pre => toRaw(pre.users || pre));
  //console.log("Updated selectedUsers:", selectedUsers.value);
}
 
});

const toggleUser = (user: User) => {
    const userIndex = selectedUsers.value.findIndex(selected => selected.id === user.id);
    if (userIndex !== -1) {
        // Wenn der Benutzer bereits ausgewählt ist, entfernen wir ihn
        selectedUsers.value.splice(userIndex, 1);
    } else {
        // Wenn der Benutzer noch nicht ausgewählt ist, fügen wir ihn hinzu
        selectedUsers.value.push(user);
    }
};


const confirmUsers = () => {
    emit('confirm', selectedUsers.value);
    closeModal();
};

const closeModal = () => {
    emit('close');
};

onMounted(async () => {

    userStore.getAllUsers();

});
</script>