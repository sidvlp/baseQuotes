import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
    console.log("Body", body);
    const { email, given_name, family_name} = body.userInfo;
   console.log("email", email);
   console.log("vorname", given_name);
   console.log("nachname", family_name);
    const user = await controller.getUser(email, given_name, family_name);
    console.log("User aus SB:", user);
    return user;
})