

export const useComments = () => {

    const submitComment = async(quoteId: number, comment : string , userId : number | undefined) => {
      //  const comment = newComment[quoteId]?.trim();
    
          try {
            await $fetch('/api/comments/', {
              method: 'POST',
              body: { comment: comment, quoteId: quoteId, userId: userId }
            });
          } catch (error) {
            console.error('Fehler beim Hinzufügen des Kommentars:', error);
          }
        
      }
    
      return{
        submitComment
      };
    }