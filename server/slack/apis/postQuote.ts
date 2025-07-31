import { Request, Response } from 'express';
import { App as SlackApp } from '@slack/bolt';


interface Quote {
  created_at: string;
  id: number;
  likes: number | null;
  quote: string | null;
  tags: string[] | null;
  userId: number | null;
  users: { email: string };
  quotes_users: { users: { email: string } }[];
}

export const postQuote = (slackApp: SlackApp) => {
  return async (req: Request<{}, {}, { quote: Quote[] }>, res: Response) => {
    const { quote } = req.body;
    const channelId = process.env.SLACK_CHANNEL as string;
    const mainEmail = quote[0]?.users?.email;

    const userId = await getUserIdsByEmails(slackApp, mainEmail)
    const relatedEmails = quote[0]?.quotes_users?.map((item: any) => item.users.email) || [];
    console.log("E-Mails aus quotes_users:", relatedEmails);
    const relatedUserIds = await getUserIdsByEmails(slackApp, relatedEmails);
    try {
      let messageText = ` 📝 <@${userId}> hat ein neues Zitat gepostet 📝 \n\n>„_*${quote[0].quote}*_“`;
      if (relatedUserIds.length > 0) {
        messageText += `\n\n👥 ${relatedUserIds
          .map((id) => `<@${id}>`)
          .join(", ")}`;
      }

      await slackApp.client.chat.postMessage({
        channel: channelId,
        text: `${quote[0].quote} -  Ein neues Zitat wurde gepostet!`,
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: messageText,
            },
          },
        ],
      });

      res.status(200).send({ message: 'Quote posted successfully' });
    } catch (error) {
      console.error('Error posting quote:', error);
      res.status(500).send({ message: 'Error posting quote' });
    }
  };
};


const getUserIdsByEmails = async (slackApp: SlackApp, emails: string | string[]): Promise<string[]> => {
  try {
    const emailList = Array.isArray(emails) ? emails : [emails];

    const userIds: string[] = [];

    for (const email of emailList) {
      const result = await slackApp.client.users.lookupByEmail({ email });

      if (result.ok && result.user && result.user.id) {
        console.log(`Slack-ID für ${email}:`, result.user.id);
        userIds.push(result.user.id);
      } else {
        console.error(`Benutzer mit der E-Mail ${email} nicht gefunden oder keine ID vorhanden.`);
        userIds.push('');
      }
    }

    return userIds;
  } catch (error: any) {
    console.error('Fehler beim Abrufen der Slack-ID:', error.message);
    return [];
  }
};




