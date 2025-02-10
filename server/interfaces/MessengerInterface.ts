export {};

declare global {
    interface MessengerInterface {
        sendQuote(quote: Quote): Promise<{ ok: boolean; ts?: string }>;

        getProfilePicture(userEmail: string): Promise<string | null>;
    }
}