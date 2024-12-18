export {};

declare global {
    interface MessengerInterface {
        sendQuote(quoteData: QuoteData): Promise<{ ok: boolean; ts?: string }>;

     /*    sendComment(messageId : string,comment: string): Promise<boolean>;

        sendLike(messageId: string): Promise<boolean>;

        deleteQuote(messageId: string): Promise<boolean>; */

    }
}