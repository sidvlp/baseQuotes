import express from 'express';
import SlackBolt from '@slack/bolt';
const { App } = SlackBolt;
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });


import { registerQuote } from './commands/quote';
import { registerReminder } from './cron/reminder';

const expressApp = express();
expressApp.use(express.json());

const slackApp = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

registerQuote(slackApp);
registerReminder(slackApp);

export { slackApp };
