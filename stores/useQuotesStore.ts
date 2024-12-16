

export const useQuotesStore = () => {
  const quotes = useState<Quote[]>();
  const quoteOfTheMonth = useState<Quote[]>();
  const comments = useState<Comment[]>();

  const loadQuotes = async () => {

    try {
      const data = await $fetch<Quote[]>('/api/quotes/', {
        method: 'GET'
      });
      quotes.value = data;
      console.log("Zitate aus DB", data);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }

    
  };

  const getQuoteOfTheMonth = async () => {

    try {
      const data = await $fetch<Quote[]>('/api/quotes/month', {
        method: 'GET'
      });
      quoteOfTheMonth.value = data;
    //  const user = data[0].users;
      console.log("QOTM:", quoteOfTheMonth.value[0]);
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }

    
  };

  const loadComments = async () => {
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
  };

  const subscribeToQuotes = () => {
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
  };


  return {
    quotes,
    loadQuotes,
    subscribeToQuotes,
    loadComments,
    subscribeToComments,
    getQuoteOfTheMonth,
    quoteOfTheMonth,
    comments
  };
};

