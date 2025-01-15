import { SupabaseService } from "./services/SupabaseService";
import { SlackService } from "./services/SlackService";

const database: DatabaseInterface = new SupabaseService();
const client: MessengerInterface = new SlackService();

export class QuoteController {


  //Quotes
  async getQuoteOfTheMonth(year: string, month : string): Promise<Quote | null> {
    return await database.getQutoteOfTheMonth(year, month);
  }

  async getAllQuotesOfTheMonth(): Promise<QuoteOfTheMonth[] | null> {
    return await database.getAllQuotesOfTheMonth();
  }

  async getAllQuotes(): Promise<Quote[] | null> {
    return await database.getAllQuotes();
  }

  async getUserQuotes(userId: number): Promise<Quote[] | null> {
    return await database.getUserQuotes(userId);
  }

  async saveQuote(quoteData: QuoteData): Promise<boolean> {
   // console.log("Quote im Controller", quoteData);
    const insertedQuote = await database.saveQuote(quoteData)
    if(insertedQuote){
   /*    console.log(insertedQuote);
      console.log("ins:", insertedQuote.quote); */
      await client.sendQuote(insertedQuote);
      return true;
    }
    
    // console.log("Response im COntroller", response);

    //quote.slack_id = slack_ts;
    //  console.log("Quote - Slack Id", quote.slack_id);
    return false;
  }

  async getBusinessUnits(): Promise<BusinessUnit[] | null> {
    return database.getBusinessUnits();
  }

  async deleteQuote(quoteId: number): Promise<boolean> {

    return await database.deleteQuote(quoteId);
  }

  async likeQuote(quoteId: number, userId: number): Promise<boolean> {
    // await client.sendLike()
    //   const quote = await database.getQuoteBySlackId(slack_id);
    //   console.log("Quote by slack_id", quote);

    return await database.likeQuote(quoteId, userId);
  }

  async dislikeQuote(quoteId: number, userId: number): Promise<boolean> {
    return await database.dislikeQuote(quoteId, userId);
  }

  async updateQuote(quote : Quote): Promise<boolean> {
    console.log("Quote im controller", quote)
    return await database.updateQuote(quote);
  
  }

  //Comments
  async getCommentsById(id: number): Promise<Comment[] | null> {
    return await database.getCommentsById(id);
  }

  async saveComment(quoteId: number, comment: string, userId: number): Promise<boolean> {
    //  console.log('Kommentar im Controller:', comment);
    //  const quote = await database.getQuoteBySlackId(slack_id);
    //  console.log("Quote by id", quote);

    return await database.saveComment(quoteId, comment, userId);

  }

  //User
  async fetchUser(email: string, vorname: string, nachname: string, imageURL : string): Promise<User | null> {
    //   console.log("Test");
    return await database.fetchUser(email, vorname, nachname, imageURL);
  }

  async getUserById(id: string): Promise<User | null> {
    return await database.getUserById(id);
  }

  async getAllUsers(): Promise<User[] | null>{
   
    return await database.getAllUsers();
  }

  async getProfileUrl(userEmail: string): Promise<string | null>{
    return await client.getProfilePicture(userEmail);
  }

  
}

