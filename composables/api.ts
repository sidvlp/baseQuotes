//Quelle: https://stackoverflow.com/questions/73354780/nuxt-3-how-to-add-default-parameters-and-headers-to-fetch
export function $api<T>(
    request: Parameters<typeof $fetch<T>>[0],
    opts?: Parameters<typeof $fetch<T>>[1],
  ) {
    const userStore = useUserStore()
  
    return $fetch<T>(request, {
      ...opts,
      headers: {
        Authorization: `Bearer ${userStore.access_token}`,
        ...opts?.headers,
      },
    })
  }