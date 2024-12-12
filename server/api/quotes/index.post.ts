import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    const quote = body as QuoteData
  //  console.log("Quote in der APi", quote);

    return await controller.saveQuote(quote);
})



