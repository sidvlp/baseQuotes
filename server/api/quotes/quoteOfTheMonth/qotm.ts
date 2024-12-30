import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    return controller.getAllQuotesOfTheMonth();
})