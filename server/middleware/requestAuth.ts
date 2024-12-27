// server/middleware/checkHeaders.ts
import { defineEventHandler, getRequestHeaders } from 'h3';

export default defineEventHandler(async (event) => {
  const headers = getRequestHeaders(event);
  //console.log(headers);

  const tokenHeader = headers['authorization'];
  if (tokenHeader) {
    const token = tokenHeader.startsWith('Bearer ')
      ? tokenHeader.slice(7)
      : tokenHeader;

    console.log(token);
    if (token) {
      const response = await $fetch<{ username: string }>(`${process.env.DOMAIN}/introspect`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          token: `${token}`,
          token_type_hint: 'access_token',
          client_id: `${process.env.CLIENT_ID}`,
          client_secret: `${process.env.CLIENT_SECRET}`,
        }),
      });

      console.log(response);
    }
  }


  /*   // Beispiel: Überprüfe den Authorization-Header
    const token = headers['authorization'];
  
    if (!token || token !== 'Bearer yourExpectedToken') {
      // Wenn der Header nicht stimmt, eine Fehlermeldung zurückgeben
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized',
        message: 'Invalid or missing Authorization header',
      });
    } */

  // Header sind gültig, Anfrage kann weiterbearbeitet werden

});
