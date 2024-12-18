

export const useCommentsStore = () => {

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


/* const loadComments = async () => {
    try {
      const response = await $fetch<Comment[]>(`/api/comments/`, { 
        method: 'GET' 
      });
    //  console.log('Kommentare', response);
      
      comments.value = response;
   //   console.log("Inhalt der Kommentare für Zitat ID:", quote.id, response.result);
     
    } catch (error) {
      console.error('Fehler beim Abrufen der Kommentare:', error);
    }
  }; */