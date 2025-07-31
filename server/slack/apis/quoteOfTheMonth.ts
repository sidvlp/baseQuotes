import { Request, Response } from 'express';
import { App as SlackApp } from '@slack/bolt';

interface Quote {
  id: number;
  quote: string;
  created_at: string;  
  users: {
    email: string;
    vorname: string;
    nachname: string;
    profile_image: string;
  };
}

export const postQuoteOfTheMonth = (slackApp: SlackApp) => {
  return async (req: Request<{}, {}, { quoteOfTheMonth: Quote }>, res: Response) => {
    const { quoteOfTheMonth } = req.body;
    const channelId = process.env.SLACK_CHANNEL as string;

    const monthNames = [
      "Januar", "Februar", "März", "April", "Mai", "Juni",
      "Juli", "August", "September", "Oktober", "November", "Dezember"
    ];

    const createdAt = new Date(quoteOfTheMonth.created_at);
    const monthName = monthNames[createdAt.getMonth()]; 
    const year = createdAt.getFullYear(); 

    try {
      const userId = await getUserIdByEmail(slackApp, quoteOfTheMonth.users.email);

      let messageText = `:tada: *Zitat des Monats ${monthName} ${year}* :tada:\n\n>„_*${quoteOfTheMonth.quote}*_“`;
      if (userId) {
        messageText += `\n\nGepostet von <@${userId}>`;
      }
      await slackApp.client.chat.postMessage({
        channel: channelId,
        text: `Zitat des Monats ${monthName} ${year}: ${quoteOfTheMonth.quote}`,
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: messageText,
            },
            accessory: {
              type: "image",
              image_url: quoteOfTheMonth.users.profile_image,
              alt_text: "Profilbild",
            }
          }
        ]
      });

      res.json({ success: true, message: 'Zitat des Monats gesendet!' });
    } catch (error: any) {
      console.error('Fehler beim Senden des Zitats:', error);
      res.status(500).json({ success: false, message: error.message || 'Unbekannter Fehler' });
    }
  };
};

const getUserIdByEmail = async (slackApp: SlackApp, email: string): Promise<string | null> => {
  try {
    const result = await slackApp.client.users.lookupByEmail({ email });
    return result.ok && result.user?.id ? result.user.id : null;
  } catch (error) {
    console.error(`Fehler beim Abrufen der Slack-ID für ${email}:`, error);
    return null;
  }
};
