import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async (event) => {
  // Typen für params definieren
  const { id } = event.context.params as { id?: string };

  

  try {
    const result = await controller.getCommentsById(Number(id)); 
   // console.log("Comments", result);
    return { success: true, message: ' Retrieved comments successfully', result };
  } catch (error) {
    console.error('Error deleting quote:', error);
    return { success: false, message: 'Error deleting quote', error };
  }
});