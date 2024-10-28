import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { messageId } = body; 
    console.log("Body in delete API", body)
  try {
    const response = await $fetch('https://slack.com/api/chat.delete', {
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

   
    if (response.ok) {
      return { success: true, message: 'Message deleted successfully' };
    } else {
      console.error('Slack API error:', response.error);
      return { success: false, message: response.error || 'Failed to delete message' };
    }
  } catch (error) {
    console.error('Error deleting message:', error);
    return { success: false, message: 'Unknown error occurred' };
  }
});
