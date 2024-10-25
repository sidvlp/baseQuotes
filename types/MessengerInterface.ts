export {};

declare global {
    interface MessengerInterface {
        sendQuote(quote: Quote): Promise<{ ok: boolean; ts?: string }>;

        sendComment(comment: Comment): Promise<boolean>;

        sendLike(quoteId: number): Promise<boolean>;

    }
}