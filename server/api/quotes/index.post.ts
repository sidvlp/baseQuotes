import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    const quote: Quote = {
        created_at: body.created_at, // Stelle sicher, dass der Body diese Felder hat
        id: body.id,
        likes: body.likes,
        quote: body.quote,
        showComments: body.showComments,
        slack_id: body.slack_id || null // Initialisiere auf null, falls nicht vorhanden
    };
    console.log("Quote in der APi", quote);
   //const quote = body.quote || (body.message && body.message.quote);

  //  sendSlackNotification(quote);
    return await controller.saveQuote(quote);
})



async function sendSlackNotification(quote: Quote) {
 /*    if (!quote || quote.trim() === '') {
        console.error('Fehler: Zitat ist leer oder ungültig.');
        return { success: false, message: 'Inhalt ist erforderlich' };
    } */

    try {
        const response = await $fetch('http://localhost:3000/api/postQuote', {
            method: 'POST',
            body: { message: quote }  
        });
        console.log('Slack response:', response);
        return response;
    } catch (error) {
        console.error('Error sending to Slack:', error);
        return { success: false, message: 'Fehler beim Senden an Slack' };
    }
}