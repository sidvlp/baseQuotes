import { defineEventHandler, readBody, sendError, sendRedirect } from 'h3'

export default defineEventHandler(async (event) => {
    console.log('Query Params:', event.context.query);  // Log query parameters
    const { code, state } = event.context.query;
  
    if (!code || !state) {
      return new Error('Error: Missing code or state');
    }
    console.log();

  try {
    const response = await fetch('https://dev-34157517.okta.com/oauth2/default/v1/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: 'http://localhost:3000/api/callback',
        client_id: '0oalho257cpLkZLvq5d7',
        client_secret: '6gowfEhKJ7wGsw-qEfFmhK3OCRdvwQ7g6C2v76-Qv6pt9Mw-USXQoFm8rCmBVlkS',
      }),
    })

    const tokenData = await response.json()

    if (response.ok) {
      const accessToken = tokenData.access_token

      event.res.setHeader('Set-Cookie', `access_token=${accessToken}; HttpOnly`)

      sendRedirect(event, '/allQuotes')
    } else {
      throw new Error('Error fetching the access token')
    }
  } catch (error) {
    return new Error('Error');
  }
})
 