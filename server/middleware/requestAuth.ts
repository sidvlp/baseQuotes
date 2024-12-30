import { navigateTo } from "nuxt/app";

export default defineEventHandler(async (event) => {
  /* const url = event.node.req.url;
  const headers = getRequestHeaders(event);
  console.log(url); */
/*   if(url === '/login' || url?.startsWith('/api/auth/callback') || url?.startsWith('/api/users/')) {
    return;
  }

  const token = headers['authorization'];
  console.log(token);
  if(!token){
    console.log("Kein Token");
    await sendRedirect(event, '/login');
  } */
  /* 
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
      console.log(response.active);
      if (!response.active) {
        return sendRedirect(event, '/login');

        throw createError({ 
          statusCode: 401,
          statusMessage: 'Unauthorized',
          message: 'Invalid or expired token',
        });
      }
      
      console.log('Token is valid.');
    } catch (error) {
    /*   console.error('Error during token introspection:', error);
      throw createError({
        statusCode: 500,
        statusMessage: 'Internal Server Error',
        message: 'An error occurred during token introspection.',
      }); 
    } */
  
});
