import { createClient } from '@supabase/supabase-js'


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements SupabaseInterface {
    
    
    async getAllQuotes(): Promise<Quote[] | null> {
        const { data, error } = await supabaseClient.from('quotes').select()

        if (error) {
            return null;
        }

        return data;
    }

   async saveQuote(quote: Quote): Promise<boolean> {
        const {data, error} = await supabaseClient.from('quotes').insert({quote});
        if (error) {
            return false;
        }
        return true;
    } 

    async deleteQuote(id: number): Promise<boolean> {
     //   console.log("ID:", id);
        const { error } = await supabaseClient.from('quotes').delete().eq('id', id);
        if ( error) {
            console.error('Error deleting quote:', error);
            return false;
        }

        return true;
    }

    
};