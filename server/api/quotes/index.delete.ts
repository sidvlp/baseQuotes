import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async (event) => {
  // Typen für params definieren
//
const body = await readBody(event);
const { slackId, fromSlack } = body;
return await controller.deleteQuote(slackId, fromSlack);
 /*  try {
    const result = await controller.deleteQuote(Number(id)); 
    return { success: true, message: 'Quote deleted successfully', result };
  } catch (error) {
    console.error('Error deleting quote:', error);
    return { success: false, message: 'Error deleting quote', error };
  } */
});
