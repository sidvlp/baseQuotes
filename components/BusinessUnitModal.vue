<template>
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-96">
            <h2 class="text-xl font-bold mb-4">Verlinke die beteiligten Personen</h2>
            <div class="grid grid-cols-2 gap-2 mb-4">
                <button v-for="businessUnit in businessUnits" @click="toggleBusinessUnit(businessUnit)" :class="[
                    'px-4 py-2 rounded-lg border text-sm',
                    selectedBusinessUnits.some(selected => selected.id === businessUnit.id)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300',
                ]">
                    {{ `${businessUnit.name}` }}
                </button>
            </div>
            <div class="flex justify-end">
                <button @click="closeModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 mr-2">
                    Abbrechen
                </button>
                <button @click="confimBusinessUnits" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Bestätigen
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const metadata = useMetadataStore();

const emit = defineEmits(['close', 'confirm']);
const selectedBusinessUnits = ref<BusinessUnit[]>([]);
const businessUnits = metadata.business_units;
const { preSelectedBusinessUnits } = defineProps<{ preSelectedBusinessUnits?: BusinessUnit[] }>();

onMounted(async () => {
    if (preSelectedBusinessUnits) {
        selectedBusinessUnits.value = preSelectedBusinessUnits.map(pre => toRaw(pre.business_units || pre));
    }
    await metadata.getBusinessUnits();
});

const toggleBusinessUnit = (businessUnit: BusinessUnit) => {
    console.log(businessUnit);
    const userIndex = selectedBusinessUnits.value.findIndex(selected => selected.id === businessUnit.id);
    if (userIndex !== -1) {
        selectedBusinessUnits.value.splice(userIndex, 1);
    } else {
        selectedBusinessUnits.value.push(businessUnit);
    }
};

const confimBusinessUnits = () => {
    console.log("bus:", selectedBusinessUnits.value);
    emit('confirm', selectedBusinessUnits.value);
    closeModal();
};

const closeModal = () => {
    emit('close');
};
</script>
