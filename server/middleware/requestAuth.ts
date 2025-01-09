
export default defineEventHandler(async (event) => {
/*     const path = event.node.req.url;
    console.log(path);

  const headers = getRequestHeaders(event);
  console.log(headers);
  const authorization = headers['authorization'];

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return sendError(event, createError({ statusCode: 401, message: 'Unauthorized: Missing or Invalid Authorization Header' }));
  }

  const token = authorization.split(' ')[1];  


  if (token !== process.env.API_KEY) {
    return sendError(event, createError({ statusCode: 403, message: 'Forbidden: Invalid API Key' }));
  }

  return { message: 'Slack request received and authenticated' };
  
 */
  

  const path = event.node.req.url;
  const headers = getRequestHeaders(event);
  console.log(path);

  if (!path || !path.startsWith('/api/quotes')) {
    return;
  }

  const authorization = headers['authorization'];

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return sendError(event, createError({ statusCode: 401, message: 'Unauthorized: Missing or Invalid Authorization Header' }));
  }

  const token = authorization.split(' ')[1];  

 // console.log("Du wirst geprpüft", token);
  if(token === process.env.SLACK_API_KEY){
    return;
  }else{
    try {
      const response = await $fetch<{ active: boolean}>(`${process.env.DOMAIN}/introspect`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          token: token, 
          token_type_hint: 'access_token',
          client_id: `${process.env.CLIENT_ID}`,
          client_secret: `${process.env.CLIENT_SECRET}`,
        }),
      });
     // console.log(response);
      if(!response.active){
        return response.active;
      }
  
      
    } catch (error) {
    console.error('Error during token introspection:', error);
      throw createError({
        statusCode: 500,
        statusMessage: 'Internal Server Error',
        message: 'An error occurred during token introspection.',
      }); 
    }
  }
  
 
    });