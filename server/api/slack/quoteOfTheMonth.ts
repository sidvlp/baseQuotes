// server/api/slack/quoteOfTheMonth.post.ts

import { defineEventHandler, readBody } from 'h3';
import { slackApp } from '~/server/slack/app'; // Pfad ggf. anpassen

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

export default defineEventHandler(async (event) => {
  const { quoteOfTheMonth } = await readBody<{ quoteOfTheMonth: Quote }>(event);
  const channelId = process.env.SLACK_CHANNEL as string;

  const monthNames = [
    'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
  ];

  const createdAt = new Date(quoteOfTheMonth.created_at);
  const monthName = monthNames[createdAt.getMonth()];
  const year = createdAt.getFullYear();

  try {
    const userId = await getUserIdByEmail(quoteOfTheMonth.users.email);

    let messageText = `:tada: *Zitat des Monats ${monthName} ${year}* :tada:\n\n>„_*${quoteOfTheMonth.quote}*_“`;
    if (userId) {
      messageText += `\n\nGepostet von <@${userId}>`;
    }

    await slackApp.client.chat.postMessage({
      channel: channelId,
      text: `Zitat des Monats ${monthName} ${year}: ${quoteOfTheMonth.quote}`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: messageText,
          },
          accessory: {
            type: 'image',
            image_url: quoteOfTheMonth.users.profile_image,
            alt_text: 'Profilbild',
          }
        }
      ]
    });

    return { success: true, message: 'Zitat des Monats gesendet!' };
  } catch (error: any) {
    console.error('Fehler beim Senden des Zitats:', error);
    return {
      success: false,
      message: error.message || 'Unbekannter Fehler'
    };
  }
});

async function getUserIdByEmail(email: string): Promise<string | null> {
  try {
    const result = await slackApp.client.users.lookupByEmail({ email });
    return result.ok && result.user?.id ? result.user.id : null;
  } catch (error) {
    console.error(`Fehler beim Abrufen der Slack-ID für ${email}:`, error);
    return null;
  }
}
