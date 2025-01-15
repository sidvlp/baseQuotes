import { createClient } from '@supabase/supabase-js'
import { supabase } from '~/database';


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey);

export class SupabaseService implements DatabaseInterface {
    async updateQuote(quote: Quote): Promise<boolean> {
        console.log("qu:", quote.quotes_users);

        if (quote.quotes_users.length === 0) {
            const { error } = await supabase
                .from('quotes_users')
                .delete()
                .eq('quote_id', quote.id);

            if (error) {
                console.error('Fehler beim Löschen von Einträgen in quotes_users:', error);
                return false;
            }
            console.log(`Alle Einträge für quote_id ${quote.id} wurden gelöscht.`);
        } else {
            const usersWithNullId = quote.quotes_users.filter((user: User) => user.id === null);

            for (const user of usersWithNullId) {
                const { data } = await supabase
                    .from('quotes_users')
                    .select('id')
                    .eq('quote_id', quote.id)
                    .eq('user_id', user.user_id)
                    .single(); 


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

        const { data: quoteData, error: quoteError } = await supabase.from('quotes').update({
            likes: quote.likes,
            quote: quote.quote,
            tags: quote.tags,
        }).eq('id', quote.id);

        if (quoteError) {
            console.error('Fehler beim Aktualisieren des Zitats:', quoteError);
            return false;
        }

        return true; 
    }

    async getBusinessUnits(): Promise<BusinessUnit[] | null> {
        const { data, error } = await supabase.from('business_units').select('*');
        if (error) {
            console.log("Error beim fetchen aller bus:", error);
            return null;
        }
        console.log(data);
        return data;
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


    async fetchUser(email: string, vorname: string, nachname: string, imageURL: string): Promise<User | null> {
        const { data, error } = await supabase.from('users').select().eq('email', email).single();

        if (error) {
            // console.log("Fehler beim fetchen des Nutzers");
            //Kann man in einer Anfrage lösen (direkt mit insert (Email auf unique stellen))
            const { error } = await supabase.from('users').insert({ email: email, vorname: vorname, nachname: nachname, profile_image: imageURL });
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
            .select('*, quotes_likes(*), quotes_bus(*, business_units(*)) ,comments(*, users(*)), users(*), quotes_users(*, users(*))')
            .order('created_at', { ascending: sortOrder === 'desc' });


      // console.log("Zitate cross:", data);

        if (error) {
            return null;
        }

        return data;
    }

    async getUserQuotes(userId: number): Promise<Quote[] | null> {
        //  console.log("UserId in SB Service:", userId);
const sortOrder = 'desc';
        const { data, error } = await supabaseClient.from('quotes').select('*, quotes_likes(*), quotes_bus(*, business_units(*)),comments(*, users(*)), users(*), quotes_users(*, users(*))')
        .eq('userId', userId).order('created_at', { ascending: sortOrder === 'desc' });;

        // console.log("Zitate by ID:", data);

        if (error) {
            return null;
        }

        return data;
    }

    async dumpQuotes(quotes: string[]) {
        const quotesToInsert = quotes.map(quote => ({
            quote: quote,
            userId: 40 
        }));
    
        const { data, error: insertError } = await supabaseClient.from('quotes').insert(quotesToInsert);
    
        if (insertError) {
            console.error("Fehler beim Einfügen der Zitate:", insertError);
        } else {
            console.log("Zitate erfolgreich eingefügt:", data);
        }
    }
    


    async saveQuote(quoteData: QuoteData): Promise<Quote | null> {
        console.log("Quote im SB-Service:", quoteData);

    //    this.dumpQuotes(quotes);

        const { data: quote, error : insertError} = await supabaseClient.from('quotes').insert({
            quote: quoteData.quote,
            tags: quoteData.tags,
            userId: quoteData.userId
        }).select('id').single();
        // console.log("Id des Zitat:", quoteId);
        if (insertError) {
            console.log("Error beim Speichern des Zitats in SB:", insertError);
            return null;
        }

        if(quoteData.users){
            const quoteUserLinks = quoteData.users.map((user) => ({
                quote_id: quote.id,
                user_id: user.id,
            }));
            console.log(quoteUserLinks);
            const { error: linkError } = await supabaseClient.from('quotes_users').insert(quoteUserLinks);
            if (linkError) {
                console.log("Error beim Linken:", linkError);
            }
        }

        if (quoteData.emails) {
            const users = await this.getUserIdsByEmails(quoteData.emails);
            console.log("userIds", users);
            if(users){
                const quoteUserLinks = users.map((user) => ({
                quote_id: quote.id,
                user_id: user.id, 
            }));
            console.log(quoteUserLinks);
        
            const { error: linkError } = await supabaseClient.from('quotes_users').insert(quoteUserLinks);
            if (linkError) {
                console.log("Error beim Slack Users Linken:", linkError);
            }}
           
        }
        
       
        const quoteBusinessUnitLink = quoteData.departments.map((departments) => ({
            quote_id: quote.id,
            bu_id: departments.id,
        }));

        console.log(quoteBusinessUnitLink);

        const { error } = await supabaseClient.from('quotes_bus').insert(quoteBusinessUnitLink);
        if (error) {
            console.log("Error beim BU Linken:", error);
        }

        const { data: insertedQuote } = await supabaseClient.from('quotes').select('*, users(*),quotes_bus(*, business_units(*)), quotes_users(*, users(*))').eq('id', quote.id) as { data: Quote | null };
        console.log("Zitat:", insertedQuote);
        if (error) {
            console.log("Error beim Speichern des Zitats in SB:", error);
            return null;
        }

        return insertedQuote;
    }

    async getUserIdsByEmails(email : string[]): Promise<User[] | null>{
            const {data,error} = await supabaseClient.from('users').select().eq('email', email);
            if(error) {
                console.log('Error beim Fetchen der UsersIDs', error);
                return null;
            }
            return data;
    }
    

    async deleteQuote(quoteId: number): Promise<boolean> {
        const { error } = await supabaseClient.from('quotes').delete().eq('id', quoteId);
        if (error) {
            console.error('Error deleting quote:', error);
            return false;
        }

        return true;
    }

    async dislikeQuote(quoteId: number, userId: number): Promise<boolean> {
        try {
            // Prüfen, ob das Paar existiert
            const { data: existingPair, error: checkError } = await supabaseClient
                .from('quotes_likes')
                .select('id')
                .eq('quote_id', quoteId)
                .eq('user_id', userId)
                .single(); // Wir erwarten maximal einen Eintrag
    
            if (checkError && checkError.code !== 'PGRST116') { // 'PGRST116' bedeutet: kein Eintrag gefunden
                console.error('Error checking existing pair for dislike:', checkError);
                return false;
            }
    
            if (!existingPair) {
                console.log('Pair does not exist, skipping dislike.');
                return true; // Kein Fehler, da es nichts zu entfernen gibt
            }
    
            // Löschen des Eintrags
            const { error: deleteError } = await supabaseClient
                .from('quotes_likes')
                .delete()
                .eq('quote_id', quoteId)
                .eq('user_id', userId);
    
            if (deleteError) {
                console.error('Error deleting pair from quotes_likes:', deleteError);
                return false;
            }
    
            // Likes-Wert abrufen
            const { data, error: fetchError } = await supabaseClient
                .from('quotes')
                .select('likes')
                .eq('id', quoteId)
                .single();
    
            if (fetchError) {
                console.error('Error fetching the quote:', fetchError);
                return false;
            }
    
            const newLikes = Math.max((data.likes || 0) - 1, 0);
    
            const { error: updateError } = await supabaseClient
                .from('quotes')
                .update({ likes: newLikes })
                .eq('id', quoteId);
    
            if (updateError) {
                console.error('Error disliking the quote:', updateError);
                return false;
            }
    
            return true;
        } catch (error) {
            console.error('Unexpected error in dislikeQuote:', error);
            return false;
        }
    }
    

    async likeQuote(quoteId: number, userId: number): Promise<boolean> {
        try {
            // Prüfen, ob das Paar bereits existiert
            const { data: existingPair, error: checkError } = await supabaseClient
                .from('quotes_likes')
                .select('id')
                .eq('quote_id', quoteId)
                .eq('user_id', userId)
                .single(); // Wir erwarten maximal einen Eintrag
    
            if (checkError && checkError.code !== 'PGRST116') { // 'PGRST116' bedeutet: kein Eintrag gefunden
                console.error('Error checking existing pair:', checkError);
                return false;
            }
    
            if (existingPair) {
                console.log('Pair already exists, skipping insert.');
                return true; // Kein Fehler, da das Paar bereits existiert
            }
    
            // Das Paar existiert noch nicht, also Einfügen
            const { error: insertError } = await supabaseClient
                .from('quotes_likes')
                .insert({ quote_id: quoteId, user_id: userId });
    
            if (insertError) {
                console.error('Error inserting pair into quotes_likes:', insertError);
                return false;
            }
    
            // Likes-Wert abrufen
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
    
            // Likes-Wert aktualisieren
            const { error: updateError } = await supabaseClient
                .from('quotes')
                .update({ likes: newLikes })
                .eq('id', quoteId);
    
            if (updateError) {
                console.error('Error liking the quote:', updateError);
                return false;
            }
    
            return true;
        } catch (error) {
            console.error('Unexpected error in likeQuote:', error);
            return false;
        }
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

        const { error } = await supabaseClient.from('comments').insert(comment);
        if (error) {
            console.error("Fehler beim Speichern des Kommentars:", error);
            return false;
        }
        return true;
    }

};


