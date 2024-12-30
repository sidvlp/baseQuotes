

export const useMetadataStore = () => {
    const business_units = ref<BusinessUnit[]>();

    const getBusinessUnits = async() => {
      //  const comment = newComment[quoteId]?.trim();
    
          try {
            const data =await $fetch<BusinessUnit[]>('/api/businessUnits/', {
              method: 'GET'
            });
            business_units.value = data;
          } catch (error) {
            console.error('Fehler beim Hinzufügen des Kommentars:', error);
          }
        
      }
    
      return{
        getBusinessUnits,
        business_units
      };
    }