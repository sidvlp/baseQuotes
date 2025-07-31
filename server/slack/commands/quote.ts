import { App } from '@slack/bolt';
import { View } from '@slack/types';


export function registerQuote(app: App) {
    app.command('/quote', async ({ command, ack }) => {
        console.log('Received /quote command:', command);
        await ack();

        const modal: View = {
            type: "modal",
            callback_id: "quote_modal",
            title: {
                type: "plain_text",
                text: "Zitat anlegen",
            },
            blocks: [
                {
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: "*Info:* Dein Zitat wird sowohl im Slack-Channel *'Zitatesammlung'* als auch in der *Webanwendung: www.basequotes.de* gepostet.",
                    },
                },
                {
                    type: "input",
                    block_id: "quote_input",
                    label: {
                        type: "plain_text",
                        text: "Gebe hier dein Zitat ein :memo:",
                    },
                    element: {
                        type: "plain_text_input",
                        action_id: "quote_text",
                        multiline: true,
                    },
                },
                {
                    type: "divider",
                },
                {
                    type: "section",
                    block_id: "colleagues_section",
                    text: {
                        type: "mrkdwn",
                        text: "*Beteiligte Personen* 🧑‍🤝‍🧑 (Optional)",
                    },
                    accessory: {
                        action_id: "colleagues_select",
                        type: "multi_users_select",
                        placeholder: {
                            type: "plain_text",
                            text: "Beteiligte Personen auswählen",
                        },
                    },
                },
                {
                    type: "divider",
                },
                {
                    type: "section",
                    block_id: "tags_section",
                    text: {
                        type: "mrkdwn",
                        text: "*Tags* 🏷️ (Optional)",
                    },
                    accessory: {
                        action_id: "tags_select",
                        type: "multi_static_select",
                        placeholder: {
                            type: "plain_text",
                            text: "Tags auswählen",
                        },
                        options: [
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Motivation",
                                },
                                value: "Motivation",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Erfolg",
                                },
                                value: "Erfolg",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Ziele",
                                },
                                value: "Ziele",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Inspiration",
                                },
                                value: "Inspiration",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Humor",
                                },
                                value: "Humor",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Lustig",
                                },
                                value: "Lustig",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Ironie",
                                },
                                value: "Ironie",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Sarkasmus",
                                },
                                value: "Sarkasmus",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Teamwork",
                                },
                                value: "Teamwork",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Zusammenarbeit",
                                },
                                value: "Zusammenarbeit",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Leadership",
                                },
                                value: "Leadership",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Kreativität",
                                },
                                value: "Kreativität",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Lebensweisheit",
                                },
                                value: "Lebensweisheit",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Random",
                                },
                                value: "Random",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Klassiker",
                                },
                                value: "Klassiker",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Tiefgründig",
                                },
                                value: "Tiefgründig",
                            },
                        ],
                    },
                },
                {
                    type: "divider",
                },
                {
                    type: "section",
                    block_id: "abteilung_section",
                    text: {
                        type: "mrkdwn",
                        text: "*Abteilung* 🏢 (Optional)",
                    },
                    accessory: {
                        action_id: "abteilung_select",
                        type: "multi_static_select",
                        placeholder: {
                            type: "plain_text",
                            text: "Abteilung auswählen",
                        },
                        options: [
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Academy",
                                },
                                value: "12:Academy",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Shopware",
                                },
                                value: "1:Shopware",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "MACH",
                                },
                                value: "3:MACH",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Pimcore",
                                },
                                value: "5:Pimcore",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Spryker",
                                },
                                value: "2:Spryker",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Magento",
                                },
                                value: "4:Magento",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Operations",
                                },
                                value: "11:Operations",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "IT",
                                },
                                value: "10:IT",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Marketing",
                                },
                                value: "9:Marketing",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Consulting",
                                },
                                value: "7:Consulting",
                            },
                            {
                                text: {
                                    type: "plain_text",
                                    text: "Sales",
                                },
                                value: "8:Sales",
                            },
                        ],
                    },
                },
            ],
            submit: {
                type: "plain_text",
                text: "Anlegen",
            },
        };

        try {
            await app.client.views.open({
                trigger_id: command.trigger_id,
                view: modal,
            });
        } catch (error) {
            console.error('Error opening modal:', error);
        }
    });

    app.view('quote_modal', async ({ ack, body, view, client }) => {
        await ack();

        const userId = body.user.id;

        console.log("UserId:", userId);

        const quoteText = view.state.values.quote_input.quote_text.value;

        const selectedColleagues = view.state.values.colleagues_section?.colleagues_select?.selected_users || [];
        const selectedTags = view.state.values.tags_section?.tags_select?.selected_options?.map(option => option.value) || [];
        const selectedDepartments = view.state.values.abteilung_section?.abteilung_select.selected_options?.map(option => {
            const id = parseInt(option.value); 
            return { id, name: option.text.text }; 
        }) || [];

        const colleagueEmails = await Promise.all(
            selectedColleagues.map(async (userId) => {
                try {
                    const response = await client.users.info({ user: userId });
                    return response.user?.profile?.email || 'No email found';
                } catch (error) {
                    console.error('Error fetching user info:', error);
                    return 'Error retrieving email';
                }
            })
        );

        const result = await app.client.users.info({
            token: process.env.SLACK_BOT_TOKEN,
            user: userId,
        });
            console.log("EMAIL:",result.user?.profile?.email);
        
        

        const newQoute = {
            quote: quoteText,
            users: [],
            tags: selectedTags,
            departments: selectedDepartments,
            emails: colleagueEmails,
            userEmail: result.user?.profile?.email,
        };
        try {
            const response = await fetch('http://localhost:3000/api/quotes/', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${process.env.WA_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newQoute),
            });
            console.log('Quote im Bot', newQoute);
            const data = await response.json();

            await client.chat.postMessage({
                channel: userId,
                text: `Vielen Dank! Dein Zitat wurde erfolgreich erstellt: "${quoteText}"`,
            });
            if (!response.ok) {
                console.error('Failed to submit quote:', newQoute);
            } else {
                console.log('Quote successfully submitted:', data.quote);
            }
        } catch (error) {
            console.error('Error submitting quote to API:', error);
        }

    });


}

