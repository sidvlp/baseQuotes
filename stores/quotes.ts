

export const useQuotesStore = () => {
  //ref oder sonst mit pinia anstatt usestate, ToDo: Piniastore implementieren
  const quotes = useState<Quote[]>();
  const quoteOfTheMonth = ref<Quote>();
  const allQuotesOfTheMonth = ref<QuoteOfTheMonth[]>([]);
  const userQuotes = useState<Quote[] | null>();
  const userStore = useUserStore();
  //const comments = useState<Comment[]>();

  const loadQuotes = async () => {

    try {
      const data = await $api<Quote[]>('/api/quotes/', {
        method: 'GET'
      });
      quotes.value = data;
     // console.log("Zitate aus DB", data);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }

  };

  const fetchUserQuotes = async (userId : number) => {
    const data = await $fetch<Quote[]>(`/api/quotes/${userId}`, {
      method: 'POST',
    });
    userQuotes.value = data;
    console.log("UserQuotes:", userQuotes.value);
  };

  const getQuoteOfTheMonth = async (year : string, month : string) => {

    try {
      const data = await $fetch<Quote>('/api/quotes/quoteOfTheMonth', {
        method: 'POST',
        body: { year : year, month : month}
      });
      quoteOfTheMonth.value = data;
    //  const user = data[0].users;
    //  console.log("QOTM:", quoteOfTheMonth.value);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }
  };

  const getAllQuotesOfTheMonth = async () => {
    try {
      const data = await $fetch<QuoteOfTheMonth[]>('/api/quotes/quoteOfTheMonth/qotm', {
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
      await $fetch('/api/quotes/like', {
        method: 'PUT',
        body: { quoteId: quoteId, userId: userId }
      });
      loadQuotes();
      fetchUserQuotes(userId);

    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
  }

  const updateQuote = async (quote : Quote ) => {
    try {  
      await $fetch('/api/quotes/update', {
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
      await $fetch(`/api/quotes/${quoteId}`, {
        method: 'DELETE',
      });
      loadQuotes();
    } catch (error) {
      console.error('Fehler beim Löschen des Zitats:', error);
    }
  }

  const dislikeQuote = async (quoteId: number, userId: number) => {

    try {
    
      await $fetch('/api/quotes/dislike', {
        method: 'PUT',
        body: { quoteId: quoteId, userId: userId }
      });
      loadQuotes();
      fetchUserQuotes(userId);
    } catch (error) {
      console.error('Fehler beim Liken des Zitats:', error);
    }
    }

 
  const postQuote = async(quote : QuoteData) => {
  //  console.log("quote im Store:", quote);
    try {
      await $fetch('/api/quotes/', {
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



 /*  const subscribeToQuotes = () => {
    supabase
      .channel('quotes_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes' }, (payload) => {

        const newQuote = payload.new as Quote;
      //  console.log("Payload",payload.eventType);
        if (payload.eventType === 'INSERT') {
          quotes.value.push(newQuote);
        } else if (payload.eventType === 'DELETE') {
          quotes.value = quotes.value.filter(quote => quote.id !== payload.old.id);
        } else if (payload.eventType === 'UPDATE'){
          const index = quotes.value.findIndex(quote => quote.id === newQuote.id);
          if (index !== -1) {
            quotes.value[index] = { ...quotes.value[index], ...newQuote }; 
        }}
      })
      .subscribe();
  };

  const subscribeToComments = () => {
    supabase
      .channel('quotes_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes' }, (payload) => {

        const newQuote = payload.new as Quote;
      //  console.log("Payload",payload.eventType);
        if (payload.eventType === 'INSERT') {
          quotes.value.push(newQuote);
        } 
      })
      .subscribe();
  }; */