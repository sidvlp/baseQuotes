import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const { id } = event.context.params as { id?: string };

    const body = await readBody(event);
    console.log('Body', body);
    const { comment } = body;

    return await controller.saveComment(Number(id),comment);
})