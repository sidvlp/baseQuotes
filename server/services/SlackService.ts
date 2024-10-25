interface SlackResponse {
    ok: boolean;
    ts?: string; 
    error?: string; 
}


export class SlackService implements MessengerInterface {

    sendComment(comment: Comment): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    sendLike(quoteId: number): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    async sendQuote(quote: Quote): Promise<SlackResponse> {
        console.log("Zitat im Slack Service", quote);
        
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3000/api/postQuote', {
                method: 'POST',
                body: { message: quote }  
            });
    
            console.log('Slack response!!!:', response);
                return response;
           
        } catch (error) {
            console.error('Fehler beim Senden an Slack:', error);
            return {
                ok: false,
                error: 'Unbekannter Fehler' 
            };
        }
    }
    
    
    


}