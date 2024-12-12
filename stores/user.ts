import { defineStore } from 'pinia';
/* import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate) */
export const useUserStore = defineStore('userStore', {
  state: () => {
    return {
      accessToken: '', 
      refreshToken: '',
      expiryTime: '',
      user: null as User | null
    };
  },
  actions: {
    setUser(user: User) {
      this.user = user;
      console.log("User erfolgreich gesetzt:", user);
    },
    getUser(): User | null {
      console.log("User aus Pinia:", this.user);
      return this.user;
    },
    clearUser() {
      this.user = null;
    },
    setTokens(accessToken: string, refreshToken: string, expiryTime: string) {
      this.accessToken = accessToken; 
      this.refreshToken = refreshToken;
      this.expiryTime = expiryTime;
    },

    async logout() {
      this.clearUser();
      this.setTokens('', '', '');
    },
  },
  persist: true
})




   /*  async refreshAccessToken() {
        const oktaDomain = 'https://dev-34157517.okta.com';
        const clientId = '0oalho257cpLkZLvq5d7';
        const clientSecret = '6gowfEhKJ7wGsw-qEfFmhK3OCRdvwQ7g6C2v76-Qv6pt9Mw-USXQoFm8rCmBVlkS';
  
        const params = new URLSearchParams();
        params.append('grant_type', 'refresh_token');
        params.append('client_id', clientId);
        params.append('client_secret', clientSecret);
        params.append('refresh_token', this.refreshToken);
  
        try {  
            const data = await $fetch<{access_token: string, refresh_token: string, expires_in: number}>('https://dev-34157517.okta.com/oauth2/v1/token', {
                method: 'POST',
                headers: {
                  'Accept': 'application/json',
                  'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                  grant_type: 'refresh_token',
                  client_id: '0oalho257cpLkZLvq5d7',
                  client_secret: '6gowfEhKJ7wGsw-qEfFmhK3OCRdvwQ7g6C2v76-Qv6pt9Mw-USXQoFm8rCmBVlkS',
                  redirect_uri: 'http://localhost:3000/api/auth/callback',
                  refresh_token: `${this.refreshToken}`,
                }),
              });
              console.log(data);
              const time = Date.now() + data.expires_in * 1000;
          this.setTokens(data.access_token, data.refresh_token,time);
          
        
        } catch (error) {
          console.error('Token refresh failed:', error);
          throw error;
        }
     , } */
   /*    isAccessTokenExpired(){
        return Date.now() > this.expiryTime;
      ,} */