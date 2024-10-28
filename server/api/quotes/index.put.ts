import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    console.log("Payload received:", body); 
    const { slackId } = body;
    console.log("Id in like api:", slackId);
 
    return await controller.likeQuote(slackId);
})



