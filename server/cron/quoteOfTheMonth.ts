
//0 9 1 * *
import { defineCronHandler } from '#nuxt/cron'

export default defineCronHandler(() => '0 9 1 * *', async () => {
  const monthNames = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember"
  ];

  const now = new Date();
  const currentMonth = now.getMonth() + 1; 
  const lastMonth = currentMonth === 1 ? 12 : currentMonth - 1;
  const year = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  console.log("kek", lastMonth, year);
  try {
    const quoteOfTheMonth = await $fetch<QuoteOfTheMonth>('/api/quotes/quoteOfTheMonth/', {
      method: 'POST',
      body: { month: lastMonth, year: year }
    });

    try {
      const resp = await $fetch('http:localhost:3001/quoteOfTheMonth', {
        method: 'POST',
        body: { quoteOfTheMonth: quoteOfTheMonth }
      });
      console.log("QOTM erfolgreich an Slack gesendet:", resp);
    } catch (error) {
      console.log("Error beim Senden des QOTM an Slack", error)
    }
  } catch (error) {
    console.error('Fehler bei der API-Abfrage:', error);
  }
})

