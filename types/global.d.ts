// global.d.ts
import { Tables } from '~/database.types';

declare global {
    type Quote = Tables<'quotes'>;
    type Comment = Tables<'comments'>;
    type User = Tables<'users'>;
    type QuotesLikes = Tables<'quotes_likes'>;
    type QuoteOfTheMonth = Tables<'quotes_of_the_month'>
    type BusinessUnit = Tables<'business_units'>
    type Tag = Tables<'tags'>
    type Userinfo = {
        email : string,
        vorname : string, 
        nachname : string
    }

    type QuoteData = {
        userId: number | undefined,
        quote: string,
        tags: Tag[],
        users: User[],
        departments: BusinessUnit[],
        emails: string[] | null,
        userEmail: string | null
    }

    type UpdatedQuoteData = {
        quoteId: number | undefined,
        quote: string,
        tags: string[],
        quotes_users: User[] 
    }
}
