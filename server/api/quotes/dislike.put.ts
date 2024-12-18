import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
   // console.log("Payload received:", body); 
    const { quoteId, userId } = body;
  //  console.log("Id in dislike api:", userId);
 
    return await controller.dislikeQuote(quoteId, userId);
})