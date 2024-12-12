import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    console.log("ID in API:", body);
    const userId = body as number;
    return controller.getUserQuotes(userId);
})