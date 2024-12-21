import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    console.log(body)
    const { year, month } = body;
   // console.log("body", body)
    return controller.getQuoteOfTheMonth(year, month);
})