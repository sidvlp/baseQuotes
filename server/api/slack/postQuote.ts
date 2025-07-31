// server/api/postQuote.post.ts

import { defineEventHandler, readBody } from 'h3';
import { slackApp } from '~/server/slack/app'; // ggf. Pfad anpassen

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

export default defineEventHandler(async (event) => {
  const body = await readBody<{ quote: Quote[] }>(event);
  const quote = body.quote;

  const channelId = process.env.SLACK_CHANNEL as string;
  const mainEmail = quote[0]?.users?.email;

  const userId = await getUserIdsByEmails(mainEmail);
  const relatedEmails = quote[0]?.quotes_users?.map((item) => item.users.email) || [];
  const relatedUserIds = await getUserIdsByEmails(relatedEmails);

  try {
    let messageText = ` 📝 <@${userId}> hat ein neues Zitat gepostet 📝 \n\n>„_*${quote[0].quote}*_“`;
    if (relatedUserIds.length > 0) {
      messageText += `\n\n👥 ${relatedUserIds.map((id) => `<@${id}>`).join(", ")}`;
    }

    await slackApp.client.chat.postMessage({
      channel: channelId,
      text: `${quote[0].quote} - Ein neues Zitat wurde gepostet!`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: messageText,
          },
        },
      ],
    });

    return { message: 'Quote posted successfully' };
  } catch (error) {
    console.error('Error posting quote:', error);
    return sendError(event, createError({ statusCode: 500, statusMessage: 'Error posting quote' }));
  }
});

async function getUserIdsByEmails(emails: string | string[]): Promise<string[]> {
  const emailList = Array.isArray(emails) ? emails : [emails];
  const userIds: string[] = [];

  for (const email of emailList) {
    try {
      const result = await slackApp.client.users.lookupByEmail({ email });
      if (result.ok && result.user && result.user.id) {
        console.log(`Slack-ID für ${email}:`, result.user.id);
        userIds.push(result.user.id);
      } else {
        console.error(`Benutzer mit der E-Mail ${email} nicht gefunden oder keine ID vorhanden.`);
        userIds.push('');
      }
    } catch (err) {
      console.error(`Fehler beim Abrufen der Slack-ID für ${email}:`, err);
      userIds.push('');
    }
  }

  return userIds;
}
