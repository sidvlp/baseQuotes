import { createClient } from '@supabase/supabase-js'


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements SupabaseInterface {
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
       console.log("Slack ID im SB Service", quote.slack_id);
       const { created_at, id, likes, quote: quoteText, showComments, slack_id } = quote;
       const { data, error } = await supabaseClient.from('quotes').insert({
        created_at,
        likes,
        quote: quoteText, 
        showComments,
        slack_id
    });
        if (error) {
            return false;
        }
        return true;
    } 

    async deleteQuote(id: number): Promise<boolean> {
       console.log("ID:", id);
        const { error } = await supabaseClient.from('quotes').delete().eq('id', id);
        if ( error) {
            console.error('Error deleting quote:', error);
            return false;
        }

        return true;
    }

    async likeQuote(slack_id: string): Promise<boolean> {
        console.log("ID in Like SB", slack_id);
        const { data, error: fetchError } = await supabaseClient
        .from('quotes')
        .select('likes')
        .eq('slack_id', slack_id)
        .single(); 

        if (fetchError) {
            console.error('Error fetching the quote:', fetchError);
            return false;
        }

        const newLikes = (data.likes || 0) + 1; 

        const { error } = await supabaseClient
         .from('quotes')
        .update({ likes: newLikes}) 
        .eq('slack_id', slack_id);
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