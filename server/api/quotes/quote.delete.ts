import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async (event) => {
    const deleteBody = await readBody(event);
    const { deleteId } = deleteBody;

  console.log("Delete Id:", deleteId); 

  try {
    return await controller.deleteQuote(Number(deleteId)); 
  } catch (error) {
    console.error('Error deleting quote:', error);
    return { success: false, message: 'Error deleting quote', error };
  }
});
