import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { messageId } = body;
  console.log("Body in delete API", body);

  try {
    let response = await $fetch('https://slack.com/api/chat.delete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
      },
      body: {
        channel: "C07PMJSKY3D",
        ts: messageId
      }
    });

    if (!response.ok) {
      console.error('Delete Slack API error:', response.error);
      return { success: false, message: response.error || 'Failed to delete message' };
    }

    const repliesResponse = await $fetch('https://slack.com/api/conversations.replies', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
      },
      params: {
        channel: "C07PMJSKY3D",
        ts: messageId
      }
    });

    if (!repliesResponse.ok) {
      console.error('Error fetching replies:', repliesResponse.error);
      return { success: false, message: repliesResponse.error || 'Failed to fetch thread replies' };
    }

    for (const reply of repliesResponse.messages) {
      if (reply.ts !== messageId) { 
        await $fetch('https://slack.com/api/chat.delete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
          },
          body: {
            channel: "C07PMJSKY3D",
            ts: reply.ts
          }
        });
      }
    }

    return { success: true, message: 'Message and thread replies deleted successfully' };

  } catch (error) {
    console.error('Error deleting message or replies:', error);
    return { success: false, message: 'Unknown error occurred' };
  }
});
