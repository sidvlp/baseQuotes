import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { messageId, text } = body; 
    console.log("Body in Comment APi", body);
  try {
    const response = await $fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
      },
      body: {
        channel: "C07PMJSKY3D",     
        text: text,            
        thread_ts: messageId    
      }
    });

    
    if (response.ok) {
      return { success: true, message: 'Comment added successfully' };
    } else {
      console.error('Slack API error:', response.error);
      return { success: false, message: response.error || 'Failed to add comment' };
    }
  } catch (error) {
    console.error('Error adding comment:', error);
    return { success: false, message: 'Unknown error occurred' };
  }
});
