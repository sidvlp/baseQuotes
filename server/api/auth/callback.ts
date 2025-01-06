import { defineEventHandler, sendError, sendRedirect } from 'h3'
import { useCookie } from 'nuxt/app';
import { useRouter } from 'vue-router';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const { code } = query;


  try {
    const data = await $fetch<{ access_token: string, refresh_token: string }>(`${process.env.DOMAIN}/token`, {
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
    //     console.log(data);

    const at = data.access_token;
    const rt = data.refresh_token;
    //       console.log(at);
   /*  const response = await $fetch<{ username: string }>(`${process.env.DOMAIN}/introspect`, {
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

    //    console.log('Introspect:',response);
    const username = response.username; */

    const userinfo = await $fetch<{ email: string, given_name: string, family_name: string }>(`${process.env.DOMAIN}/userinfo`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${at}`,
      },
    });

    //    console.log("Username:", username);
    //     console.log("Userinfo:", userinfo);
    //  console.log("given_name:", userinfo.given_name)
 
   
    let imageURL = null;

    try {
      const profileResponse = await $fetch<{ profileImageUrl: string }>('http://localhost:3001/getProfileImage', {
        method: 'POST',
        body: { email: userinfo.email },
      });
      imageURL = profileResponse?.profileImageUrl || null;
    } catch (error) {
      console.log("Fehler beim Abrufen des Profilbilds: ", error);
      imageURL = null; 
      
    }
    const userData = {
      email: userinfo.email,
      vorname: userinfo.given_name,
      nachname: userinfo.family_name,
      imageURL: imageURL
    }
    try {
      const user = await $fetch<User>('/api/users/', {
        method: 'POST',
        body: userData,
      });
      console.log(userData)

      // console.log("User in callback:", user);

      setCookie(event, 'user_data', String(user?.id), {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });

      setCookie(event, 'at', String(at), {
        httpOnly: false,
        secure: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });

      //  setCookie(event, 'user_id', String(user?.id), { httpOnly: true, secure: true })
      return sendRedirect(event, '/');
    } catch (error) {
      console.log("Error beim User callback: ", error);
    }





  } catch (error) {
    console.log("Error beim Token-Exchange: ", error);
  }


  /*   const tokenData = await response.json();
    
    if (!response.ok) {
        console.error('Error response:', tokenData); // Log the error response
        throw new Error('Error fetching the access token');
    } */
});



