import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {

    const userStore = useUserStore();  
    const user = ref<User | null>(null);
    const count = ref(0)
   
    
    function increment() {
      count.value++
    }
    function setUser(newUser: User) {
        user.value = newUser 
        userStore.$patch({});
     //   console.log('User gesetzt:', user.value); // Debugging
      }
    function logoutUser(){
      user.value = null;
    }  
    return { count, increment, user,setUser, logoutUser }
  },
  {
    persist: true,
  }
)
