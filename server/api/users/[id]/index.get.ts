

import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const { id } = event.context.params as { id?: string };
   // console.log("User id in API",id)
    return controller.getUserById(id as string);
})