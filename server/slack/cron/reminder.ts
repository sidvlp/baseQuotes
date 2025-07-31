import cron from 'node-cron';
import { App } from '@slack/bolt';

export function registerReminder(app: App) {
  cron.schedule('0 0 1 1,4,7,10 *', async () => {
    try {
      const usersResponse = await app.client.users.list({});
      const users = usersResponse.members || [];

      for (const user of users) {
        if (!user.is_bot && !user.deleted) {
          try {
            if (user.id) {
              const dm = await app.client.conversations.open({ users: user.id });
              const channelId = dm.channel?.id;

              if (typeof channelId === 'string') {
                await app.client.chat.postMessage({
                  channel: channelId,
                  text: "👋 Hey! Kurze Erinnerung an die Zitatesammlung! Schau vorbei! 😊\n" +
                    "Du kannst ein neues Zitat mit /quote anlegen. 📝\n" +
                    "Der Channel 'zitatesammlung' wartet auf dich! 🚀",
                  attachments: [
                    {
                      text: "Klick auf den Button, um zur Webanwendung zu gelangen:",
                      actions: [
                        {
                          type: "button",
                          text: "Zur Zitatesammlung",
                          url: "http://localhost:3000/"
                        }
                      ]
                    }
                  ]
                });
              }
            }
          } catch (dmError) {
            console.error(`Fehler beim Senden an ${user.real_name || user.id}:`, dmError);
          }
        }
      }

      console.log('Alle Nachrichten erfolgreich gesendet!');
    } catch (error) {
      console.error('Fehler beim Abrufen der Nutzerliste:', error);
    }
  });
}
