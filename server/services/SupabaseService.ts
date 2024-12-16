import { createClient } from '@supabase/supabase-js'
import { supabase } from '~/composables/database';


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements SupabaseInterface {
  async getUserById(id: string): Promise<User | null> {
        const {data, error} = await supabase.from('users').select().eq('id', id).single();
        return data;
    }
  
  
    async getUser(email: string, vorname: string, nachname : string): Promise<User | null> {
        const {data, error} = await supabase.from('users').select().eq('email', email).single();
     
        if(error){
            console.log("Fehler beim fetchen des Nutzers");
            const {error} = await supabase.from('users').insert({email : email, vorname : vorname, nachname: nachname});
            const {data} = await supabase.from('users').select().eq('email', email).single();
            if(error){
                console.log("Fehler beim Erstellen des Nutzers:")
                return null;
            }
           console.log("User angelegt", data);
            return data;
        }
       console.log("User gefetcht", data);
        return data;
    }

  async getQutoteOfTheMonth(): Promise<Quote[] | null> {
        const { data, error } = await supabase
        .from('quotes')
        .select(`*, comments(*), users(*)`)
        .order('likes', { ascending: false})
        .limit(1)

        if (error) {
            throw new Error(error.message)
        }

        console.log('Monat:', data);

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
    
    
    
    async getAllQuotes(): Promise<Quote[] | null> {

        let sortOrder = 'asc';

        const { data, error } = await supabaseClient
        .from('quotes')
        .select('*, comments(*, users(*)), users(*)')  // Join auf users für sowohl quotes als auch comments
        .order('created_at', { ascending: sortOrder === 'desc' });
      
        
       console.log("Zitate cross:", data);

        if (error) {
            return null;
        }

        return data;
    }

    async getUserQuotes(userId : number): Promise<Quote[] | null> {
      //  console.log("UserId in SB Service:", userId);
        

        const { data, error} = await supabaseClient.from('quotes').select('*').eq('userId', userId);

        
      // console.log("Zitate by ID:", data);

        if (error) {
            return null;
        }

        return data;
    }



   async saveQuote(quoteData: QuoteData): Promise<boolean> {
        //ToDo: Slack User authentifizieren: User-Id mit Slack-Id mappen
       console.log("Quote im SB-Service:", quoteData);

       const { error } = await supabaseClient.from('quotes').insert({
        quote: quoteData.quote, 
        tags: quoteData.tags,
        userId: quoteData.userId
    });
        if (error) {
            console.log("Error beim Speichern des Zitats in SB:", error);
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