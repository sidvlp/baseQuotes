export {};

declare global {
    interface SupabaseInterface {
        //quotes
        getAllQuotes(): Promise<Quote[] | null>;

        saveQuote(quote: Quote): Promise<boolean>;

        deleteQuote(id: number): Promise<boolean>;

        likeQuote(id: string): Promise<boolean>;

        getQuoteById(id: number): Promise<Quote | null>;

        getQuoteBySlackId(id: string): Promise<Quote | null>;

        //comments
        getCommentsById(id: number): Promise<Comment[] | null>

        saveComment(quiteId: number, comment: string): Promise<boolean>;
    }
}