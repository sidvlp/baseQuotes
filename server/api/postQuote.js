export default defineEventHandler(async (event) => {
    const body = await readBody(event);

    if(!body.message){
        return {
            success: false,
            message: 'Inhalt ist erforderlich'
        };
    }
//https://api.slack.com/methods/chat.postMessage#markdown
//https://api.slack.com/web#posting_json
    try {
        const response = await fetch('https://slack.com/api/chat.postMessage', {
            method : 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.SLACK_BOT_TOKEN}`
            },
            body: JSON.stringify({
                channel: `${process.env.SLACK_CHANNEL}`,
                text: body.message
            })
        });

        const data = await response.json();
        console.log('Slack response:', data);

        if(!data.ok){
            return {
                success: false,
                message: data.error || 'Unbekannter Fehler bei Slack'
            };
        }

        return {
            success: true,
            message: 'Nachricht gesendet!'
        };
    }catch (error){
        return {
            success: false,
            message: error.message || 'Unbekannter Fehler'
        }
    }
});