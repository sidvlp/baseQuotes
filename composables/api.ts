//Quelle: https://stackoverflow.com/questions/73354780/nuxt-3-how-to-add-default-parameters-and-headers-to-fetch
import type { NitroFetchOptions } from 'nitropack';

export async function $api<T>(
  request: Parameters<typeof $fetch<T>>[0],
  opts?: NitroFetchOptions<'post', 'get'> 
): Promise<T | null> {
  const userStore = useUserStore()

  return $fetch<NonNullable<T>>(request, {
    ...opts,
    headers: {
      Authorization: `Bearer ${userStore.access_token}`,
      ...opts?.headers,
    },
  })
    .then((response) => {
      if (!response) {
        userStore.logoutUser();
        return null;
      }
      return response as T; 
    })
    .catch((error) => {
      console.error('Fehler bei der Anfrage:', error);
      userStore.logoutUser(); 
      return null;
    });
}
