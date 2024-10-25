//simport { SlackService } from "./services/SlackService";
import { compileScript } from "vue/compiler-sfc";
import { SupabaseService } from "./services/SupabaseService";
import { SlackService } from "./services/SlackService";



const database: SupabaseInterface = new SupabaseService();
const client: MessengerInterface = new SlackService();


export class QuoteController {

   /*  async sendQuote(quote: Quote): Promise<boolean> {
    //    return await client.sendQuote(quote);
    } */

    async getAllQuotes(): Promise<Quote[] | null> {
        return await database.getAllQuotes();
    }

    async saveQuote(quote: Quote): Promise<boolean> {
     //   console.log("Quote im Controller", quote);

       const response = await client.sendQuote(quote);
      // console.log("Response im COntroller", response);
       const slack_ts = response.ts || null;
       quote.slack_id = slack_ts;
    //  console.log("Quote - Slack Id", quote.slack_id);
        return await database.saveQuote(quote);
    }

    async deleteQuote(id: number): Promise<boolean>{
    //    console.log("Gelöschte Id im Controller", id);
        return await database.deleteQuote(id);
    }

    async likeQuote(id: number): Promise<boolean>{
      //  await client.sendLike()
        return await database.likeQuote(id);
    }

    async getCommentsById(id: number): Promise<Comment[] | null>{
        return await database.getCommentsById(id);
    }

    async saveComment(quoteId: number, comment: string): Promise<boolean>{
        console.log('Kommentar im Controller:', comment);

        return await database.saveComment(quoteId, comment);
    }


}

