import { createClient } from '@supabase/supabase-js'
import { supabase } from '~/database';


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);



export class SupabaseService implements DatabaseInterface {
    async updateQuote(quote: Quote): Promise<boolean> {
        console.log("qu:", quote.quotes_users);
      
        // Wenn quotes_users leer ist, lösche alle Einträge für diese quote_id aus quotes_users
        if (quote.quotes_users.length === 0) {
          const { deleteError } = await supabase
            .from('quotes_users')
            .delete()
            .eq('quote_id', quote.id);
      
          if (deleteError) {
            console.error('Fehler beim Löschen von Einträgen in quotes_users:', deleteError);
            return false;
          }
          console.log(`Alle Einträge für quote_id ${quote.id} wurden gelöscht.`);
        } else {
          // Wenn quotes_users nicht leer ist, prüfen wir, ob es neue Einträge gibt und hinzufügen
          const usersWithNullId = quote.quotes_users.filter((user: User) => user.id === null);
      
          for (const user of usersWithNullId) {
            // Überprüfe, ob bereits ein Eintrag mit dieser Kombination von quote_id und user_id existiert
            const { data } = await supabase
              .from('quotes_users')
              .select('id')
              .eq('quote_id', quote.id)
              .eq('user_id', user.user_id)
              .single(); // Wir erwarten nur einen Eintrag oder null
      
      
            // Falls der Eintrag nicht existiert, füge ihn hinzu
            if (!data) {
              const { error } = await supabase.from('quotes_users').insert([
                {
                  quote_id: quote.id,
                  user_id: user.user_id,
                }
              ]);
      
              if (error) {
                console.error('Fehler beim Hinzufügen eines neuen Benutzers zu quotes_users:', error);
                return false;
              }
            } else {
              console.log(`Eintrag für quote_id ${quote.id} und user_id ${user.user_id} existiert bereits.`);
            }
          }
        }
      
        // Schritt 3: Führe das Update auf der quotes-Tabelle durch
        const { data: quoteData, error: quoteError } = await supabase.from('quotes').update({
          likes: quote.likes,
          quote: quote.quote,
          tags: quote.tags,
        }).eq('id', quote.id);
      
        if (quoteError) {
          console.error('Fehler beim Aktualisieren des Zitats:', quoteError);
          return false;
        }
      
        return true; // Erfolgreiches Update
      }
      


    async getAllUsers(): Promise<User[] | null> {
        const { data, error } = await supabase.from('users').select('*');
        if (error) {
            console.log("Error beim fetchen aller user:", error);
            return null;
        }
        console.log(data);
        return data;
    }

    async getUserById(id: string): Promise<User | null> {
        const { data, error } = await supabase.from('users').select().eq('id', id).single();
        return data;
    }


    async fetchUser(email: string, vorname: string, nachname: string): Promise<User | null> {
        const { data, error } = await supabase.from('users').select().eq('email', email).single();

        if (error) {
            // console.log("Fehler beim fetchen des Nutzers");
            //Kann man in einer Anfrage lösen (direkt mit insert (Email auf unique stellen))
            const { error } = await supabase.from('users').insert({ email: email, vorname: vorname, nachname: nachname });
            const { data } = await supabase.from('users').select().eq('email', email).single();
            if (error) {
                //          console.log("Fehler beim Erstellen des Nutzers:")
                return null;
            }
            //      console.log("User angelegt", data);
            return data;
        }
        //   console.log("User gefetcht", data);
        return data;
    }

    async getQutoteOfTheMonth(year: string, month: string): Promise<Quote | null> {
        const { data, error } = await supabase
            .from('quotes_of_the_month')
            .select(`*, quotes(*, comments(*), users(*))`).eq('year', year).eq('month', month).limit(1).single()


        if (error) {
            throw new Error(error.message)
        }

        //   console.log('Monat:', data.quotes);

        return data.quotes;
    }

    async getAllQuotesOfTheMonth(): Promise<QuoteOfTheMonth[] | null> {
        const { data, error } = await supabase
            .from('quotes_of_the_month')
            .select(`*`)


        if (error) {
            throw new Error(error.message)
        }

        //  console.log('Zitate des Monats:', data);

        return data;
    }

    async getQuoteById(id: number): Promise<Quote | null> {
        const { data, error } = await supabaseClient.from('quotes').select().eq('id', id).single()

        if (error) {
            return null;
        }
        return data;
    }

    async getAllQuotes(): Promise<Quote[] | null> {

        let sortOrder = 'asc';

        const { data, error } = await supabaseClient
            .from('quotes')
            .select('*, quotes_likes(*), comments(*, users(*)), users(*), quotes_users(*, users(*))')
            .order('created_at', { ascending: sortOrder === 'desc' });


        // console.log("Zitate cross:", data);

        if (error) {
            return null;
        }

        return data;
    }

    async getUserQuotes(userId: number): Promise<Quote[] | null> {
        //  console.log("UserId in SB Service:", userId);

        const { data, error } = await supabaseClient.from('quotes').select('*, quotes_likes(*), comments(*, users(*)), users(*), quotes_users(*, users(*))').eq('userId', userId);

        // console.log("Zitate by ID:", data);

        if (error) {
            return null;
        }

        return data;
    }



    async saveQuote(quoteData: QuoteData): Promise<Quote | null> {
        //ToDo: Slack User authentifizieren: User-Id mit Slack-Id mappen
        // console.log("Quote im SB-Service:", quoteData);

        const { data: quote, error } = await supabaseClient.from('quotes').insert({
            quote: quoteData.quote,
            tags: quoteData.tags,
            userId: quoteData.userId
        }).select('id').single();
        // console.log("Id des Zitat:", quoteId);
        if (error) {
            console.log("Error beim Speichern des Zitats in SB:", error);
            return null;
        }

        const quoteUserLinks = quoteData.users.map((user) => ({
            quote_id: quote.id,
            user_id: user.id,
        }));

        console.log(quoteUserLinks);

        const { error: linkError } = await supabaseClient.from('quotes_users').insert(quoteUserLinks);
        if (linkError) {
            console.log("Error beim Linken:", linkError);
        }

        const { data: insertedQuote } = await supabaseClient.from('quotes').select('*, users(*), quotes_users(*, users(*))').eq('id', quote.id) as { data: Quote | null };
        console.log("Zitat:", insertedQuote);
        if (error) {
            console.log("Error beim Speichern des Zitats in SB:", error);
            return null;
        }

        return insertedQuote;
    }

    async deleteQuote(quoteId: number): Promise<boolean> {
        //console.log("ID:", id);
        const { error } = await supabaseClient.from('quotes').delete().eq('quote_id', quoteId);
        if (error) {
            console.error('Error deleting quote:', error);
            return false;
        }

        return true;
    }

    async dislikeQuote(quoteId: number, userId: number): Promise<boolean> {
        try {
            const { data, error } = await supabaseClient
                .from('quotes_likes')
                .delete()
                .eq('quote_id', quoteId)
                .eq('user_id', userId);
        } catch (error) {
            console.log("Error beim Disliken:", error);
        }

        const { data, error: fetchError } = await supabaseClient
            .from('quotes')
            .select('likes')
            .eq('id', quoteId)
            .single();

        if (fetchError) {
            console.error('Error fetching the quote:', fetchError);
            return false;
        }

        const newLikes = (data.likes || 0) - 1;

        const { error } = await supabaseClient
            .from('quotes')
            .update({ likes: newLikes })
            .eq('id', quoteId);
        if (error) {
            console.error('Error disliking the quote:', error);
            return false;
        }

        return true;
    }

    async likeQuote(quoteId: number, userId: number): Promise<boolean> {

        try {
            const { data, error } = await supabaseClient.from('quotes_likes').insert({ quote_id: quoteId, user_id: userId });
        } catch (error) {
            console.log("Error bei Likes_quotes:", error);
        }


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
            .update({ likes: newLikes })
            .eq('id', quoteId);
        if (error) {
            console.error('Error liking the quote:', error);
            return false;
        }

        return true;
    }


    async getCommentsById(id: number): Promise<Comment[] | null> {
        const { data, error } = await supabaseClient.from('comments').select('*').eq('quote_id', id);
        if (error) {
            console.error('Error deleting quote:', error);
            return null;
        }

        return data;
    }

    async saveComment(quoteId: number, commentText: string, userId: number): Promise<boolean> {
        const comment = {
            quote_id: quoteId,
            content: commentText,
            author: userId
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