import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const router = useRouter();

    const userStore = useUserStore();  
    const user = ref<User | null>(null);
    const access_token = ref<string>();
    const allUsers = ref<User[]>();

    function setUser(newUser: User) {
        user.value = newUser 
        userStore.$patch({});
       // console.log('User gesetzt:', user.value); 
      }

      function setAT(at: string) {
        access_token.value = at; 
        userStore.$patch({});
       // console.log('User gesetzt:', user.value); 
      }
    function logoutUser(){
      router.push('/login');
      user.value = null;
      access_token.value = '';
      console.log("Logout im store");
    }  
    async function fetchUser(userId : string){
      try {
        const fetchedUser = await $fetch(`/api/users/${userId}`);
        setUser(fetchedUser as User);
      } catch (error) {
        console.error('Fehler beim Laden des Benutzers:', error);
      }
    }
    async function getAllUsers() {
      try {
        const users = await $fetch<User[]>('/api/users/', {
          method: 'GET'
        });
       // console.log("allUsers:", users);
        allUsers.value = users;
      } catch (error) {
        console.error('Fehler beim Laden aller Benutzer:', error);
        return [];
      }
    }
    return { user,setUser, logoutUser, fetchUser , allUsers, getAllUsers, access_token, setAT}
  },
  {
    persist: true
  }
)
