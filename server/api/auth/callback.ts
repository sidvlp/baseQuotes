import { defineEventHandler, sendError, sendRedirect } from 'h3'

import { useUserStore } from '~/stores/user';

export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const { code, state } = query;
  
/*     console.log("Query", query);
    console.log("Code", code);
    console.log("State", state); */
 


    try {  
        const data = await $fetch<{access_token : string, refresh_token : string}>(`${process.env.DOMAIN}/token`, {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              grant_type: 'authorization_code',
              client_id: `${process.env.CLIENT_ID}`,
              client_secret: `${process.env.CLIENT_SECRET}`,
              redirect_uri: 'http://localhost:3000/api/auth/callback',
              code: `${code}`
            }),
          });
          console.log(data);

          const at = data.access_token;
          const rt = data.refresh_token;
            console.log(at);
          const response = await $fetch<{username : string}>(`${process.env.DOMAIN}/introspect`, {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              token: `${at}`,
              token_type_hint: 'access_token',
              client_id: `${process.env.CLIENT_ID}`,
              client_secret: `${process.env.CLIENT_SECRET}`,
            }),
          });

          console.log('Introspect:',response);
          const username = response.username;

          const userinfo = await $fetch<{email : string, given_name: string, family_name: string}>(`${process.env.DOMAIN}/userinfo`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',        
              'Authorization': `Bearer ${at}`,     
            },
          });
          
      //    console.log("Username:", username);
          console.log("Userinfo:", userinfo);
   
         const user ={
          email : userinfo.email,
          vorname : userinfo.given_name,
          nachname : userinfo.family_name
        }
         setCookie(event, 'userinfo', JSON.stringify(user));

       console.log(getCookie(event, "userinfo")) ;

       return sendRedirect(event,"/");

    }catch (error){
    console.log("Error beim Token-Exchange: ", error);
    }

  
/*   const tokenData = await response.json();
  
  if (!response.ok) {
      console.error('Error response:', tokenData); // Log the error response
      throw new Error('Error fetching the access token');
  } */
});  
