import { createClient } from '@supabase/supabase-js'


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements SupabaseInterface {
    
    
    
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
       
       const { created_at, id, likes, quote: quoteText, showComments, slack_id } = quote;
       const { data, error } = await supabaseClient.from('quotes').insert({
        created_at,
        id,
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

    async likeQuote(id: number): Promise<boolean> {
        const { data, error: fetchError } = await supabaseClient
        .from('quotes')
        .select('likes')
        .eq('id', id)
        .single(); 

        if (fetchError) {
            console.error('Error fetching the quote:', fetchError);
            return false;
        }

        const newLikes = (data.likes || 0) + 1; 

        const { error } = await supabaseClient
         .from('quotes')
        .update({ likes: newLikes}) 
        .eq('id', id);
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
            quote_id: quoteId,   // Verknüpfe den Kommentar mit der Quote-ID
            content: commentText, // Der eigentliche Kommentartext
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