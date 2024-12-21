interface SlackResponse {
    ok: boolean;
    ts?: string; 
    error?: string; 
}


export class SlackService implements MessengerInterface {
 /*   async deleteQuote(messageId: string): Promise<boolean> {
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3000/api/slack/', {
                method: 'DELETE',
                body: { messageId: messageId}
            });
    
                return true;
           
        } catch (error) {
            console.error('Fehler beim Senden an Slack:', error);
            return false;
        }
    } */

/*    async sendComment(messageId : string,comment: string): Promise<boolean> {
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3000/api/slack/comment', {
                method: 'POST',
                body: { messageId: messageId, text : comment}
            });
    
                return true;
           
        } catch (error) {
            console.error('Fehler beim Senden an Slack:', error);
            return false;
        }
    } */
/*     async sendLike(messageId: string): Promise<boolean> {
        
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3000/api/slack/like', {
                method: 'POST',
                body: { messageId: messageId}
            });
    
                return true;
           
        } catch (error) {
            console.error('Fehler beim Senden an Slack:', error);
            return false;
        }
    }
 */
    async sendQuote(quote: Quote): Promise<SlackResponse> {
       /*  console.log("Zitat im Slack Service", quote);
        console.log("ins:", quote[0].quote); */
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3001/postQuote', {
                method: 'POST',
                body: { quote: quote[0]} , 
                headers: {
                    'Content-Type': 'application/json' 
                }
            });
        
            console.log('Slack response:', response);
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