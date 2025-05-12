import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabaseClient = createClient(supabaseUrl, supabaseKey, {db: {schema: "bachelor_basequotes_sid_wannink"} });

export class SupabaseService implements DatabaseInterface {

    async updateQuote(quote: Quote): Promise<boolean> {

        const tables = [
            { name: 'quotes_users', key: 'user_id', data: quote.quotes_users },
            { name: 'quotes_tags', key: 'tag_id', data: quote.quotes_tags },
            { name: 'quotes_bus', key: 'bu_id', data: quote.quotes_bus }
        ];

        for (const table of tables) {
            if (table.data.length === 0) {
                const { error } = await supabaseClient.from(table.name).delete().eq('quote_id', quote.id);
                if (error) {
                    console.error(`Fehler beim Löschen von Einträgen in ${table.name}:`, error);
                    return false;
                }
            } else {
                const existingEntries = await supabaseClient.from(table.name).select(table.key).eq('quote_id', quote.id);
                if (existingEntries.error) {
                    console.error(`Fehler beim Abrufen der Einträge von ${table.name}:`, existingEntries.error);
                    return false;
                }

                const existingIds = new Set(existingEntries.data.map((entry: any) => entry[table.key]));
                const currentIds = new Set(table.data.map((item: any) => item[table.key]));

                for (const item of table.data) {
                    if (!existingIds.has(item[table.key])) {
                        const { error } = await supabaseClient.from(table.name).insert([
                            { quote_id: quote.id, [table.key]: item[table.key] }
                        ]);
                        if (error) {
                            console.error(`Fehler beim Hinzufügen eines neuen Eintrags zu ${table.name}:`, error);
                            return false;
                        }
                    }
                }

                for (const id of existingIds) {
                    if (!currentIds.has(id)) {
                        const { error } = await supabaseClient.from(table.name).delete().eq('quote_id', quote.id).eq(table.key, id);
                        if (error) {
                            console.error(`Fehler beim Entfernen eines Eintrags von ${table.name}:`, error);
                            return false;
                        }
                    }
                }
            }
        }

        return true;
    }


    async getBusinessUnits(): Promise<BusinessUnit[] | null> {
        const { data, error } = await supabaseClient.from('business_units').select('*');
        if (error) {
            console.log("Error beim fetchen aller bus:", error);
            return null;
        }
        console.log(data);
        return data;
    }

    async getTags(): Promise<Tag[] | null> {
        const { data, error } = await supabaseClient.from('tags').select('*');
        if (error) {
            console.log("Error beim fetchen aller Tags:", error);
            return null;
        }
        console.log(data);
        return data;
    }

    async getAllUsers(): Promise<User[] | null> {
        const { data, error } = await supabaseClient.from('users').select('*');
        if (error) {
            console.log("Error beim fetchen aller user:", error);
            return null;
        }
        console.log(data);
        return data;
    }

    async getUserById(id: string): Promise<User | null> {
        const { data, error } = await supabaseClient.from('users').select().eq('id', id).single();
        return data;
    }


    async fetchUser(email: string, vorname: string, nachname: string, imageURL: string): Promise<User | null> {
        console.log("email in sb service:", email);
        const { data, error } = await supabaseClient.from('users').select().eq('email', email).single();
        console.log("kek", error);
        if (error) {
            //Kann man in einer Anfrage lösen (direkt mit insert (Email auf unique stellen))
            const { error } = await supabaseClient.from('users').insert({ email: email, vorname: vorname, nachname: nachname, profile_image: imageURL });
            const { data } = await supabaseClient.from('users').select().eq('email', email).single();
            console.log("user in sb service: ", data);
            if (error) {
                return null;
            }

            return data;
        }
        return data;
    }

    async getQutoteOfTheMonth(year: string, month: string): Promise<Quote | null> {
        const { data, error } = await supabaseClient
            .from('quotes_of_the_month')
            .select(`*, quotes(*, comments(*), users(*))`).eq('year', year).eq('month', month).limit(1).single()


        if (error) {
            throw new Error(error.message)
        }

        return data.quotes;
    }

    async getAllQuotesOfTheMonth(): Promise<QuoteOfTheMonth[] | null> {
        const { data, error } = await supabaseClient
            .from('quotes_of_the_month')
            .select(`*`)


        if (error) {
            throw new Error(error.message)
        }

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
            .select('*, quotes_likes(*), quotes_bus(*, business_units(*)) ,comments(*, users(*)), users(*), quotes_users(*, users(*)), quotes_tags(*, tags(*))')
            .order('created_at', { ascending: sortOrder === 'desc' });

        if (error) {
            return null;
        }

        return data;
    }

    async getUserQuotes(userId: number): Promise<Quote[] | null> {
        const sortOrder = 'desc';
        const { data, error } = await supabaseClient.from('quotes').select('*, quotes_likes(*), quotes_bus(*, business_units(*)), quotes_tags(*, tags(*)),comments(*, users(*)), users(*), quotes_users(*, users(*))')
            .eq('userId', userId).order('created_at', { ascending: sortOrder === 'desc' });;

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
        console.log("Quote im sb service", quoteData);
        let userId = quoteData.userId;
        if (!userId) {
            const { data: user } = await supabaseClient.from('users').select('id').eq('email', quoteData.userEmail);
            userId = user?.[0].id;
        }

        const { data: quote, error: insertError } = await supabaseClient.from('quotes').insert({
            quote: quoteData.quote,
            userId: userId
        }).select('id').single();

        if (insertError) {
            console.log("Error beim Speichern des Zitats in SB:", insertError);
            return null;
        }

        if (quoteData.users) {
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
            if (users) {
                const quoteUserLinks = users.map((user) => ({
                    quote_id: quote.id,
                    user_id: user.id,
                }));
                console.log(quoteUserLinks);

                const { error: linkError } = await supabaseClient.from('quotes_users').insert(quoteUserLinks);
                if (linkError) {
                    console.log("Error beim Slack Users Linken:", linkError);
                }
            }

        }

        if (quoteData.tags?.length) {
            const hasTagIds = quoteData.tags.every(tag => typeof tag === "object" && "id" in tag);

            if (hasTagIds) {
                const quoteTagLinks = quoteData.tags.map(tag => ({
                    quote_id: quote.id,
                    tag_id: tag.id,
                }));

                const { error } = await supabaseClient.from('quotes_tags').insert(quoteTagLinks);
                if (error) {
                    console.log("Error beim Tag Linken:", error);
                }
            } else {
                const allTags = await this.getTags();

                const selectedTags = allTags?.filter(tag => tag.name && quoteData.tags.includes(tag.name));

                if (selectedTags?.length) {
                    const quoteTagLinks = selectedTags.map(tag => ({
                        quote_id: quote.id,
                        tag_id: tag.id,
                    }));

                    const { error } = await supabaseClient.from('quotes_tags').insert(quoteTagLinks);
                    if (error) {
                        console.log("Error beim Tag Linken:", error);
                    }
                } else {
                    console.log("Keine passenden Tags gefunden!");
                }
            }
        }

        if (quoteData.departments?.length) {
            const hasDepartmentIds = quoteData.departments.every(d => typeof d === "object" && "id" in d);

            if (hasDepartmentIds) {
                const quoteBusLinks = quoteData.departments.map(bu => ({
                    quote_id: quote.id,
                    bu_id: bu.id,
                }));

                const { error } = await supabaseClient.from('quotes_bus').insert(quoteBusLinks);
                if (error) {
                    console.log("Error beim Bu Linken:", error);
                }
            } else {
                const allBus = await this.getBusinessUnits();

                const selectedBus = allBus?.filter(d => d.name && quoteData.departments.includes(d.name));

                if (selectedBus?.length) {
                    const quoteBusLinks = selectedBus.map(d => ({
                        quote_id: quote.id,
                        bu_id: d.id,
                    }));

                    const { error } = await supabaseClient.from('quotes_bus').insert(quoteBusLinks);
                    if (error) {
                        console.log("Error beim BU Linken:", error);
                    }
                } else {
                    console.log("Keine passenden BU gefunden!");
                }
            }
        }

        const { data: insertedQuote } = await supabaseClient.from('quotes').select('*, users(*),quotes_bus(*, business_units(*)), quotes_tags(*, tags(*)), quotes_users(*, users(*))').eq('id', quote.id) as { data: Quote | null };
        console.log("Zitat:", insertedQuote);

        return insertedQuote;
    }

    async getUserIdsByEmails(email: string[]): Promise<User[] | null> {
        const { data, error } = await supabaseClient.from('users').select().in('email', email);
        if (error) {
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

            const { data: existingPair, error: checkError } = await supabaseClient
                .from('quotes_likes')
                .select('id')
                .eq('quote_id', quoteId)
                .eq('user_id', userId)
                .single();

            if (checkError && checkError.code !== 'PGRST116') {
                console.error('Error checking existing pair for dislike:', checkError);
                return false;
            }

            if (!existingPair) {
                console.log('Pair does not exist, skipping dislike.');
                return true;
            }

            const { error: deleteError } = await supabaseClient
                .from('quotes_likes')
                .delete()
                .eq('quote_id', quoteId)
                .eq('user_id', userId);

            if (deleteError) {
                console.error('Error deleting pair from quotes_likes:', deleteError);
                return false;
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

            const { data: existingPair, error: checkError } = await supabaseClient
                .from('quotes_likes')
                .select('id')
                .eq('quote_id', quoteId)
                .eq('user_id', userId)
                .single();

            if (checkError && checkError.code !== 'PGRST116') {
                console.error('Error checking existing pair:', checkError);
                return false;
            }

            if (existingPair) {
                console.log('Pair already exists, skipping insert.');
                return true;
            }

            const { error: insertError } = await supabaseClient
                .from('quotes_likes')
                .insert({ quote_id: quoteId, user_id: userId });

            if (insertError) {
                console.error('Error inserting pair into quotes_likes:', insertError);
                return false;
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


