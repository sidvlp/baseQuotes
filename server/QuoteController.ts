//simport { SlackService } from "./services/SlackService";
import { SupabaseService } from "./services/SupabaseService";



const database: SupabaseInterface = new SupabaseService();
//const client: MessengerInterface = new SlackService();


export class QuoteController {

   /*  async sendQuote(quote: Quote): Promise<boolean> {
    //    return await client.sendQuote(quote);
    } */

    async getAllQuotes(): Promise<Quote[] | null> {
        return await database.getAllQuotes();
    }

    async saveQuote(quote: Quote): Promise<boolean> {
        return await database.saveQuote(quote);
    }

    async deleteQuote(id: number): Promise<boolean>{
      //  console.log("kek", id);
        return await database.deleteQuote(id);
    }
}

