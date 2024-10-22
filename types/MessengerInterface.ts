export {};

declare global {
    interface MessengerInterface {
        sendQuote(quote: Quote): Promise<Quote>;

    }
}