

export const useQuotesStore = () => {
  //ref oder sonst mit pinia anstatt usestate, ToDo: Piniastore implementieren
  const quotes = useState<Quote[]>(); 
  const quoteOfTheMonth = ref<Quote>();
  const allQuotesOfTheMonth = ref<QuoteOfTheMonth[] | null>([]);
  const userQuotes = useState<Quote[] | null>();
  const userStore = useUserStore();
  //const comments = useState<Comment[]>();

  const loadQuotes = async () => {

    try {
      const data = await $api<Quote[]>('/api/quotes/', {
        method: 'GET'
      });
      console.log("response", data);
      if(data){
        quotes.value = data; 
      }else{
        quotes.value = [];
      }
      
     // console.log("Zitate aus DB", data);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }

  };

  const fetchUserQuotes = async () => {
    if(userStore.user){
      const data = await $api<Quote[]>(`/api/quotes/${userStore.user.id}`, {
        method: 'POST',
      });
      userQuotes.value = data;
      console.log("UserQuotes:", userQuotes.value);
    }
    
  };

  const getQuoteOfTheMonth = async (year : string, month : string) => {

    try {
      const data = await $api<Quote>('/api/quotes/quoteOfTheMonth', {
        method: 'POST',
        body: { year : year, month : month}
      });
      if(data){
        quoteOfTheMonth.value = data;
      }
    //  const user = data[0].users;
    //  console.log("QOTM:", quoteOfTheMonth.value);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }
  };

  const getAllQuotesOfTheMonth = async () => {
    try {
      const data = await $api<QuoteOfTheMonth[]>('/api/quotes/quoteOfTheMonth/qotm', {
        method: 'POST',
    
      });
      allQuotesOfTheMonth.value = data;
    //  const user = data[0].users;
  //    console.log("QOTM:", allQuotesOfTheMonth.value);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }
  };

  const likeQuote = async (quoteId: number, userId: number) => {
    try {  
      await $api('/api/quotes/like', {
        method: 'PUT',
        body: { quoteId: quoteId, userId: userId }
      });
      loadQuotes();
      fetchUserQuotes();

    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
  }

  const updateQuote = async (quote : Quote ) => {
    try {  
      await $api('/api/quotes/update', {
        method: 'POST',
        body: { quote : quote }
      });
      loadQuotes();
      
    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
  }

  const deleteQuote = async (quoteId : number ) => {
    try {  
      await $api(`/api/quotes/${quoteId}`, {
        method: 'DELETE',
      });
      loadQuotes();
      fetchUserQuotes()
    } catch (error) {
      console.error('Fehler beim Löschen des Zitats:', error);
    }
  }

  const dislikeQuote = async (quoteId: number, userId: number) => {

    try {
    
      await $api('/api/quotes/dislike', {
        method: 'PUT',
        body: { quoteId: quoteId, userId: userId }
      });
      loadQuotes();
      fetchUserQuotes();
    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
    }

 
  const postQuote = async(quote : QuoteData) => {
  //  console.log("quote im Store:", quote);
    try {
      await $api('/api/quotes/', {
        method: 'POST',
        body: quote,
      });
      
    } catch (error) {
      console.error('Fehler beim Hinzufügen des Zitats:', error);
    }
  }


  return {
    quotes,
    loadQuotes,
    getQuoteOfTheMonth,
    quoteOfTheMonth,
    likeQuote, 
    dislikeQuote,
    postQuote,
    getAllQuotesOfTheMonth,
    allQuotesOfTheMonth,
    updateQuote,
    deleteQuote,
    fetchUserQuotes,
    userQuotes
  };
};



 