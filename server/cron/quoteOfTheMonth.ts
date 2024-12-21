
//0 9 1 * *
import { defineCronHandler } from '#nuxt/cron'

export default defineCronHandler(() => '0 9 1 * *', async () => {
    console.log('Cron-Job läuft...');
  try {
    const quoteOfTheMonth = await $fetch<QuoteOfTheMonth>('/api/quotes/qotm', {
      method: 'POST'
    });
    console.log('API-Abfrage erfolgreich:', quoteOfTheMonth);
    try{
      const resp = await $fetch('http:localhost:3001/quoteOfTheMonth', {
        method: 'POST',
        body: { quoteOfTheMonth : quoteOfTheMonth}
      });
      console.log("QOTM erfolgreich an Slack gesendet:", resp);
     }catch(error){
      console.log("Error beim Senden des QOTM an Slack", error)
     }
  } catch (error) {
    console.error('Fehler bei der API-Abfrage:', error);
  }
})

/* try{
  const response = await $fetch('http:localhost:3001/quoteOfTheMonth', {
    method: 'POST',
    body: { qotm : qotm}
  });
  console.log("QOTM erfolgreich an Slack gesendet:", response);
 }catch(error){
  console.log("Error beim Senden des QOTM an Slack", error)
 } */