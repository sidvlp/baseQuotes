import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const { id } = event.context.params as { id?: number };

console.log(id);
    return controller.getUserQuotes(id as number);
})