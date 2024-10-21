
import type { Tables } from '../database.types';

export type Quote = Tables<'quotes'>;

export const useQuotesStore = () => {
  const quotes = useState<Quote[]>('quotes', () => []);

  const loadQuotes = async () => {
    const { data, error } = await supabase.from('quotes').select('*');
    if (!error) {
      quotes.value = data;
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
