// ~/composables/useAuth.ts
import { useState } from '#app';
import { authService } from '~/services/authService'; // authService importieren
import type { User } from '@supabase/supabase-js'; // Typen importieren
import { ref } from 'vue';


export const useAuth = () => {
  // Der Benutzerzustand wird gespeichert
  const user = ref<User | null>(null); // Anfangs null

  const client = useSupabaseClient();

  const fetchUser = async () => {
    const { data, error } = await client.auth.getUser();
    if (error) {
      console.error('Error fetching user:', error.message);
      user.value = null; // Setze auf null im Fehlerfall
    } else {
      user.value = data.user; // Benutzerobjekt speichern
    }
  };

  const signOut = async () => {
    await client.auth.signOut();
    user.value = null; 
  };

  const signIn = async (email: string, password: string) => {
    const client = useSupabaseClient();
    const errorMsg = ref<string | null>(null);

    try {
      const { error } = await client.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        throw error;
      }
    } catch (error: any) {
      errorMsg.value = error.message || 'An error occurred';
      throw errorMsg; 
    }
  };

  fetchUser();

  return {
    user,
    fetchUser,
    signOut,
    signIn
  };
};
