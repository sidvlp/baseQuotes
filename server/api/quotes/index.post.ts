import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    const quote: Quote = {
        created_at: body.created_at,
    id: body.id,
    likes: body.likes,
    quote: body.quote,
    tags: body.tags,
    user_uid: body.user_uid
    };
    console.log("Quote in der APi", quote);
   //const quote = body.quote || (body.message && body.message.quote);

  //  sendSlackNotification(quote);
    return await controller.saveQuote(quote);
})



