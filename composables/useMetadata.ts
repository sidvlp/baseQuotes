

export const useMetadata = () => {
    const business_units = ref<BusinessUnit[]>();
    const tags = ref<Tag[]>();
    const getBusinessUnits = async() => {
          try {
            const data =await $api<BusinessUnit[]>('/api/businessUnits/', {
              method: 'GET'
            });
            business_units.value = data ?? [];
          } catch (error) {
            console.error('Fehler beim fetchen der Abteilungen:', error);
          }
        
      }

    const getTags = async() => {      
            try {
              const data =await $api<Tag[]>('/api/tags/', {
                method: 'GET'
              });
              tags.value = data ?? [];
                      } catch (error) {
              console.error('Fehler beim fetchen der Tags:', error);
            }
          
        }
    
      return{
        getBusinessUnits,
        business_units,
        getTags,
        tags
      };
    }