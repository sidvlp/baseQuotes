import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
   // console.log("Payload received:", body); 
    const { quote } = body;
    console.log("Id in like api:", quote);
 
    return await controller.updateQuote(quote);
})