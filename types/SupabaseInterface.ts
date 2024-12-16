export {};

declare global {
    interface SupabaseInterface {
        //quotes
        getAllQuotes(): Promise<Quote[] | null>;

        saveQuote(quoteData: QuoteData): Promise<boolean>;

        deleteQuote(id: string): Promise<boolean>;

        likeQuote(quoteId: number): Promise<boolean>;

        getQuoteById(id: number): Promise<Quote | null>;

        getQuoteBySlackId(id: string): Promise<Quote | null>;

        getUserQuotes(userId : number): Promise<Quote[] | null> 

        //comments
        getCommentsById(id: number): Promise<Comment[] | null>

        saveComment(quiteId: number, comment: string): Promise<boolean>;

        getQutoteOfTheMonth(): Promise<Quote[] | null>;

        //user
        getUser(email: string, vorname : string, nachname : string): Promise<User | null>;

        getUserById(id: string): Promise<User | null>;
    }
}