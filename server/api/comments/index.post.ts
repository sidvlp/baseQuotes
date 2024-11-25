import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const { id } = event.context.params as { id?: string };

    const body = await readBody(event);
    console.log('Body', body);
    const { comment, quoteId, fromSlack } = body;

    return await controller.saveComment(quoteId,comment, fromSlack);
})