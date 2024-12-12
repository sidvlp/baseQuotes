<template>
    <div>
      <h1>Callback</h1>
      <p v-if="code && state">
        Erfolgreich authentifiziert! Code: {{ code }}<br />
        State: {{ state }}
      </p>
      <p v-else>
        Es wurden keine gültigen Parameter empfangen.
      </p>
    </div>
  </template>
  
  <script setup lang="ts">
  const router = useRouter();
  const route = useRoute();
  const code = route.query.code;
  const state = route.query.state;
  var access_token = '';
  const userStore = useUserStore()
 

  if(code){
    try{
      const data = await $fetch<{access_token : string, expires_in : string}>('https://dev-34157517.okta.com/oauth2/v1/token', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          client_id: '0oalho257cpLkZLvq5d7',  
          client_secret: '6gowfEhKJ7wGsw-qEfFmhK3OCRdvwQ7g6C2v76-Qv6pt9Mw-USXQoFm8rCmBVlkS',
          redirect_uri: 'http://localhost:3000/callback',  
          code: `${code}`,  
        }),
      });
   //   console.log("Data:", data);
      access_token = data.access_token;
      const expires_in = data.expires_in;
   //  console.log('AT:', access_token);
     userStore.accessToken = access_token;
     userStore.expiryTime = expires_in;

     const userInfo = await $fetch<{email : string, given_name: string, family_name: string}>('https://dev-34157517.okta.com/oauth2/v1/userinfo', {
            method: 'GET',
            headers: {
              'Accept': 'application/json',        
              'Authorization': `Bearer ${access_token}`,     
            },
          });
          console.log(userInfo);
          
          const userData = await $fetch('/api/users/', { 
   method: 'POST',
   body: { userInfo: userInfo }
});


const user = userData as User;

//console.log("User Data received:", user);

if (user) {
//  userStore.setUser(user);
//userStore.user = user;
userStore.user = user;
 // console.log("User successfully set:", user);
} else {
  console.error("User object is missing in response");
}



/* const { user : User } = userData.user;  // Accessing user from the 'data' object
console.log("Destructured User:", user);

userStore.setUser(user);
 */

  }catch(error){
    console.error('Kein Authorization Code gefunden!', error);
  }

  router.push("/");
  
  }
  

  </script>
  

  