// global.d.ts
import { Tables } from '~/database.types';

declare global {
    type Quote = Tables<'quotes'>;
    type Comment = Tables<'comments'>;
}
