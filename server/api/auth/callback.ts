import { defineEventHandler, sendError, sendRedirect } from 'h3'

export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const { code, state } = query;

/*     if (!code || !state) {
        return sendError(event, 400, 'Error: Missing code or state');
    }
 */
    console.log("Query", query);

    console.log("Code", code);

    console.log("State", state);

    try {  
        const data = await $fetch('https://dev-34157517.okta.com/oauth2/default/v1/token', {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              grant_type: 'authorization_code',
              client_id: '0oalho257cpLkZLvq5d7',
              client_secret: '6gowfEhKJ7wGsw-qEfFmhK3OCRdvwQ7g6C2v76-Qv6pt9Mw-USXQoFm8rCmBVlkS',
              redirect_uri: 'http://localhost:3000/api/auth/callback',
              code: `${code}`
            }),
          });
          console.log(data);

    }catch (error){
            console.log("Error beim Token-Exchange: ", error);
    }

  
/*   const tokenData = await response.json();
  
  if (!response.ok) {
      console.error('Error response:', tokenData); // Log the error response
      throw new Error('Error fetching the access token');
  } */
});  
