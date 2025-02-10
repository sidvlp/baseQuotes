import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    const { quoteId, userId } = body; 
    return await controller.likeQuote(quoteId, userId);
})



