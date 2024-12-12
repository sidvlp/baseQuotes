// global.d.ts
import { Tables } from '~/database.types';

declare global {
    type Quote = Tables<'quotes'>;
    type Comment = Tables<'comments'>;
    type User = Tables<'users'>;

    type Userinfo = {
        email : string,
        vorname : string, 
        nachname : string
    }

    type QuoteInfo = {
        userId: number | undefined,
        quote: string,
        tags: string[]
    }
}
