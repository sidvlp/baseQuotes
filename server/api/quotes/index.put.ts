import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    console.log("Payload received:", body); 
    const { quoteId, fromSlack } = body;
    console.log("Id in like api:", body);
 
    return await controller.likeQuote(quoteId, fromSlack);
})



