

export const useQuotesStore = () => {
  const quotes = useState<Quote[]>('quotes', () => []);

  const loadQuotes = async () => {

    try {
      const data = await $fetch<Quote[]>('/api/quotes/quotes', {
        method: 'GET' 
      });
      quotes.value = data;
    } catch (error) {
      console.error('Fehler beim Laden der Zitate:', error);
    }
  };

  const subscribeToQuotes = () => {
    supabase
      .channel('quotes_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes' }, (payload) => {
      //  console.log(payload);
        const newQuote = payload.new as Quote; 
  
        if (payload.eventType === 'INSERT') {
          quotes.value.push(newQuote); 
        } else if (payload.eventType === 'DELETE') {

          quotes.value = quotes.value.filter(quote => quote.id !== payload.old.id);
        }
      })
      .subscribe();
  };
  

  return {
    quotes,
    loadQuotes,
    subscribeToQuotes,
  };
};
