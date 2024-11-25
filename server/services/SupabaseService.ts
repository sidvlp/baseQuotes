import { createClient } from '@supabase/supabase-js'
import { supabase } from '~/composables/database';


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements SupabaseInterface {

  async getQutoteOfTheMonth(): Promise<Quote[] | null> {
        const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .order('likes', { ascending: false})
        .limit(1)

        if (error) {
            throw new Error(error.message)
        }

        return data ;
     }





    async getQuoteBySlackId(id: string): Promise<Quote | null> {
        const { data, error } = await supabaseClient.from('quotes').select().eq('slack_id', id).single()
        console.log("Slack id in SB", id);
        if( error){
            return null;
        }
        return data;
    }
    
    
   async getQuoteById(id: number): Promise<Quote | null> {
        const { data, error } = await supabaseClient.from('quotes').select().eq('id', id).single()
      
        if( error){
            return null;
        }
        return data;
    }
    
    
    
    //Table: quotes
    async getAllQuotes(): Promise<Quote[] | null> {
        const { data, error } = await supabaseClient.from('quotes').select()

        if (error) {
            return null;
        }

        return data;
    }

   async saveQuote(quote: Quote): Promise<boolean> {
      // console.log("Zitat im SB Service:", quote);
      // console.log("Slack ID im SB Service", quote.slack_id);
       const { created_at, id, likes, quote: quoteText, showComments } = quote;
       const { data, error } = await supabaseClient.from('quotes').insert({
        likes,
        quote: quoteText, 
        showComments
    });
        if (error) {
            return false;
        }
        return true;
    } 

    async deleteQuote(id: string): Promise<boolean> {
       console.log("ID:", id);
        const { error } = await supabaseClient.from('quotes').delete().eq('slack_id', id);
        if ( error) {
            console.error('Error deleting quote:', error);
            return false;
        }

        return true;
    }

    async likeQuote(quoteId: number): Promise<boolean> {
        console.log("ID in Like SB", quoteId);
        const { data, error: fetchError } = await supabaseClient
        .from('quotes')
        .select('likes')
        .eq('id', quoteId)
        .single(); 

        if (fetchError) {
            console.error('Error fetching the quote:', fetchError);
            return false;
        }

        const newLikes = (data.likes || 0) + 1; 

        const { error } = await supabaseClient
         .from('quotes')
        .update({ likes: newLikes}) 
        .eq('id', quoteId);
        if ( error) {
            console.error('Error liking the quote:', error);
            return false;
        }

        return true;
    } 

    //Table: comments
    async getCommentsById(id: number): Promise<Comment[] | null> {
        const { data, error } = await supabaseClient.from('comments').select('*').eq('quote_id', id);
        if ( error) {
            console.error('Error deleting quote:', error);
            return null;
        }

        return data;
    }

    async saveComment(quoteId: number, commentText: string): Promise<boolean> {
        const comment = {
            quote_id: quoteId,   
            content: commentText, 
        };

        console.log("Fertiger Kommentar", comment);
    
        const { data, error } = await supabaseClient.from('comments').insert(comment);
        if (error) {
            console.error("Fehler beim Speichern des Kommentars:", error);
            return false;
        }
        return true;
    }
    
};