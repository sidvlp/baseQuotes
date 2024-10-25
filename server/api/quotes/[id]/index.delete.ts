import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async (event) => {
  // Typen für params definieren
  const { id } = event.context.params as { id?: string };

  

  try {
    const result = await controller.deleteQuote(Number(id)); 
    return { success: true, message: 'Quote deleted successfully', result };
  } catch (error) {
    console.error('Error deleting quote:', error);
    return { success: false, message: 'Error deleting quote', error };
  }
});
