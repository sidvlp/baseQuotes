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

    async getQuoteOfTheMonth(): Promise<Quote[] | null> {
      return await database.getQutoteOfTheMonth();
    }

    async getAllQuotes(): Promise<Quote[] | null> {
        return await database.getAllQuotes();
    }

    async saveQuote(quote: Quote): Promise<boolean> {
     //   console.log("Quote im Controller", quote);

       const response = await client.sendQuote(quote);
      // console.log("Response im COntroller", response);
       const slack_ts = response.ts ?? "";
       //quote.slack_id = slack_ts;
    //  console.log("Quote - Slack Id", quote.slack_id);
        return await database.saveQuote(quote);
    }

    async deleteQuote(slack_id: string, fromSlack : boolean): Promise<boolean>{
    //    console.log("Gelöschte Id im Controller", id);
    const quote = await database.getQuoteBySlackId(slack_id);
    //  console.log("Quote by id", quote);
      if ( quote){
        
       //   await client.deleteQuote(quote.slack_id);
        
      
      }
        return await database.deleteQuote(slack_id);
    }

    async likeQuote(quoteId: number): Promise<boolean>{
       // await client.sendLike()
    //   const quote = await database.getQuoteBySlackId(slack_id);
    //   console.log("Quote by slack_id", quote);
      
        return await database.likeQuote(quoteId);
    }

    async getCommentsById(id: number): Promise<Comment[] | null>{
        return await database.getCommentsById(id);
    }

    async saveComment(quoteId: number, comment: string, fromSlack: boolean): Promise<boolean>{
      //  console.log('Kommentar im Controller:', comment);
    //  const quote = await database.getQuoteBySlackId(slack_id);
      //  console.log("Quote by id", quote);
    
         return await database.saveComment(quoteId, comment);
        
    }


}

