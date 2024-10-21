import { defineEventHandler, readBody } from 'h3';

interface SlackResponse {
  ok: boolean;
  error?: string;
}

interface ResponseBody {
  success: boolean;
  message: string;
}

export default defineEventHandler(async (event): Promise<ResponseBody> => {
  const body = await readBody(event);

  if (!body.message) {
    return {
      success: false,
      message: 'Inhalt ist erforderlich'
    };
  }

  try {
    const response = await fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
      },
      body: JSON.stringify({
        channel: process.env.SLACK_CHANNEL,
        text: body.message
      })
    });

    const data: SlackResponse = await response.json();
    console.log('Slack response:', data);

    if (!data.ok) {
      return {
        success: false,
        message: data.error || 'Unbekannter Fehler bei Slack'
      };
    }

    return {
      success: true,
      message: 'Nachricht gesendet!'
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Unbekannter Fehler'
    };
  }
});
``
