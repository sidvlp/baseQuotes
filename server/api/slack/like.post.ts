import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { channel, timestamp, reaction } = body;

  console.log("Like API: ", body);
  try {
    const response = await $fetch('https://slack.com/api/reactions.add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
      },
      body: {
        channel: channel,
        timestamp: timestamp,
        name: reaction 
      }
    });

    if (response.ok) {
      return { success: true, message: 'Reaction added successfully' };
    } else {
      console.error('Slack API error:', response.error);
      return { success: false, message: response.error || 'Failed to add reaction' };
    }
  } catch (error) {
    console.error('Error adding reaction:', error);
    return { success: false, message: 'Unknown error' };
  }
});
