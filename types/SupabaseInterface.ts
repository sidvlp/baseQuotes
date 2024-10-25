export {};

declare global {
    interface SupabaseInterface {
        //quotes
        getAllQuotes(): Promise<Quote[] | null>;

        saveQuote(quote: Quote): Promise<boolean>;

        deleteQuote(id: number): Promise<boolean>;

        likeQuote(id: number): Promise<boolean>;

        //comments
        getCommentsById(id: number): Promise<Comment[] | null>

        saveComment(quiteId: number, comment: string): Promise<boolean>;
    }
}