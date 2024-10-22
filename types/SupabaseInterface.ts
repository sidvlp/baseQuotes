export {};

declare global {
    interface SupabaseInterface {
        getAllQuotes(): Promise<Quote[] | null>;

        saveQuote(quote: Quote): Promise<boolean>;

        deleteQuote(id: number): Promise<boolean>;
    }
}