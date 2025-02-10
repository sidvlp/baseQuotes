import { ref } from 'vue';

export const useModal = () => {
    const selectedItems = reactive({
        tags: [] as Tag[],
        users: [] as User[],
        businessUnits: [] as BusinessUnit[],
      });
  const activeModal = ref<string | null>(null);

  const openModal = (modalName: string) => {
    activeModal.value = modalName; 
  };

  const closeModal = () => {
    activeModal.value = null;
  };

  const isModalActive = (modalName: string) => {
    return activeModal.value === modalName;
  };

  const confirmItem = (type: 'tags' | 'users' | 'businessUnits', items: any[]) => {
    selectedItems[type] = items;
    closeModal();
  };

  const removeItem = (type: 'tags' | 'users' | 'businessUnits', item: any) => {
    selectedItems[type] = selectedItems[type].filter((i) => i !== item);
  }; 

  const resetValues = () => {
    selectedItems.businessUnits = [],
    selectedItems.tags = [],
    selectedItems.users = []
  }

  return {
    openModal,
    closeModal,
    isModalActive,
    selectedItems,
    confirmItem,
     removeItem,
     resetValues
  };
};



