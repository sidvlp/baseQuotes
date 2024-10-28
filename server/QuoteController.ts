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
       const slack_ts = response.ts ?? "";
       quote.slack_id = slack_ts;
    //  console.log("Quote - Slack Id", quote.slack_id);
        return await database.saveQuote(quote);
    }

    async deleteQuote(id: number): Promise<boolean>{
    //    console.log("Gelöschte Id im Controller", id);
    const quote = await database.getQuoteById(id);
    //  console.log("Quote by id", quote);
      if ( quote){
       await client.deleteQuote(quote.slack_id);
      }
        return await database.deleteQuote(id);
    }

    async likeQuote(slack_id: string): Promise<boolean>{
       // await client.sendLike()
       const quote = await database.getQuoteBySlackId(slack_id);
       console.log("Quote by slack_id", quote);
       if ( quote){
        await client.sendLike(quote.slack_id);
       }
        return await database.likeQuote(slack_id);
    }

    async getCommentsById(id: number): Promise<Comment[] | null>{
        return await database.getCommentsById(id);
    }

    async saveComment(slack_id: string, comment: string): Promise<boolean>{
      //  console.log('Kommentar im Controller:', comment);
      const quote = await database.getQuoteBySlackId(slack_id);
      //  console.log("Quote by id", quote);
        if ( quote){
         await client.sendComment(quote.slack_id, comment);
         return await database.saveComment(quote.id, comment);
        }
      return false;
    }


}

