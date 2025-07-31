// server/api/slack/getProfileImage.post.ts

import { defineEventHandler, readBody } from 'h3';
import { slackApp } from '~/server/slack/app'; 

export default defineEventHandler(async (event) => {
  const { email } = await readBody<{ email: string }>(event);

  try {
    const result = await slackApp.client.users.lookupByEmail({
      token: process.env.SLACK_BOT_TOKEN!,
      email,
    });

    if (result.user?.profile?.image_192) {
      const imageUrl = result.user.profile.image_192;
      return { success: true, profileImageUrl: imageUrl };
    } else {
      console.log('⚠️ Kein Profilbild gefunden.');
      return { success: false, message: 'Kein Profilbild gefunden' };
    }
  } catch (error: any) {
    console.error('Fehler beim Abrufen des Profilbildes:', error);
    return {
      success: false,
      message: error.message || 'Unbekannter Fehler',
    };
  }
});
