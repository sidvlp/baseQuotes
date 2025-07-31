import { defineNitroPlugin } from '#imports';
import { slackApp } from '../slack/app';

export default defineNitroPlugin(async () => {
  await slackApp.start();
  console.log('⚡ Slack Bot läuft im Nuxt-Backend');
});
