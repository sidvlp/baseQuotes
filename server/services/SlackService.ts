interface SlackResponse {
    ok: boolean;
    ts?: string; 
    error?: string; 
}


export class SlackService implements MessengerInterface {
    async sendQuote(quote: Quote): Promise<SlackResponse> {
       /*  console.log("Zitat im Slack Service", quote);
        console.log("ins:", quote[0].quote); */
        try {
            const response = await $fetch<SlackResponse>('http://localhost:3001/postQuote', {
                method: 'POST',
                body: { quote: quote} , 
                headers: {
                   // 'Authorization': `Bearer ${process.env.SLACK_API_KEY}`,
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