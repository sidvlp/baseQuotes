import { Request, Response } from 'express';
import { App as SlackApp } from '@slack/bolt';

export const getProfileImage = (slackApp: SlackApp) => {
  return async (req: Request<{}, {}, { email: string }>, res: Response) => {
    const { email } = req.body;

    try {
      const result = await slackApp.client.users.lookupByEmail({
        token: `${process.env.SLACK_BOT_TOKEN}`,
        email: email,
      });

      if (result.user && result.user.profile && result.user.profile.image_192) {
        const imageUrl = result.user.profile.image_192;
        res.json({ success: true, profileImageUrl: imageUrl });
      } else {
        console.log('Kein Profilbild gefunden.');
        res.status(404).json({ success: false, message: 'Kein Profilbild gefunden' });
      }
    } catch (error) {
      console.error('Fehler beim Abrufen des Profilbildes:', error);
      res.status(500).json({ success: false, message: error || 'Unbekannter Fehler' });
    }
  };
};


