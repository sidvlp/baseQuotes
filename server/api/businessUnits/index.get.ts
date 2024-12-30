import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
   /*  const headers = event.headers;
    console.log(headers); */
    console.log("Test");
    return controller.getBusinessUnits();
})