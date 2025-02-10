import { QuoteController } from "~/server/QuoteController";

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
const body = await readBody(event);
const { comment, quoteId, userId } = body;
return await controller.saveComment(quoteId, comment, userId);
})