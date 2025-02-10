export { };

declare global {
    interface DatabaseInterface {
        //quotes
        getAllQuotes(): Promise<Quote[] | null>;

        saveQuote(quoteData: QuoteData): Promise<Quote | null>;

        deleteQuote(quoteId: number): Promise<boolean>;

        likeQuote(quoteId: number, userId: number): Promise<boolean>;

        dislikeQuote(quoteId: number, userId: number): Promise<boolean>;

        getQuoteById(id: number): Promise<Quote | null>;

        updateQuote(quote: Quote): Promise<boolean>;


        getUserQuotes(userId: number): Promise<Quote[] | null>;

        getBusinessUnits(): Promise<BusinessUnit[] | null>;

        getTags(): Promise<Tag[] | null>;

        //comments
        getCommentsById(id: number): Promise<Comment[] | null>

        saveComment(quiteId: number, comment: string, userId: number): Promise<boolean>;

        getQutoteOfTheMonth(year: string, month: string): Promise<Quote | null>;

        getAllQuotesOfTheMonth(): Promise<QuoteOfTheMonth[] | null>;

        //user
        fetchUser(email: string, vorname: string, nachname: string, imageURL: string): Promise<User | null>;

        getUserById(id: string): Promise<User | null>;

        getAllUsers(): Promise<User[] | null>;
    }
}