import { QuoteController } from '~/server/QuoteController';

const controller: QuoteController = new QuoteController();

export default defineEventHandler(async event => {
    const body = await readBody(event);
   // console.log("Body", body);
    const { email, vorname, nachname, imageURL} = body;
  /*  console.log("email", email);
   console.log("vorname", vorname);
   console.log("nachname", nachname); */
    const user = await controller.fetchUser(email, vorname, nachname, imageURL);
  //  console.log("User aus SB:", user);
    return user;
})