export {};

declare global {
    interface MessengerInterface {
        sendQuote(quote: Quote): Promise<{ ok: boolean; ts?: string }>;

        getProfilePicture(userEmail: string): Promise<string | null>;
     /*    sendComment(messageId : string,comment: string): Promise<boolean>;

        sendLike(messageId: string): Promise<boolean>;

        deleteQuote(messageId: string): Promise<boolean>; */

    }
}