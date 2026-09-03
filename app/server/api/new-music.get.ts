export default cachedEventHandler(async () => {
  const config = useRuntimeConfig()

  const token = config.spotifyToken
  
  const url = "https://api.spotify.com/v1/artists/4zmZ8lVLzGc84S4v2B1rLx/albums?include_groups=album%2Csingle&market=NG"

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!response.ok) {
      const errorBody = await response.text()
      console.error('Spotify error:', errorBody)
      throw createError({
        statusCode: response.status,
        statusMessage: `Spotify API error: ${errorBody}`
      })
    }

    const data = await response.json()
    return data.items.sort((a, b) => {
      return new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
    })

  } catch (error) {
    console.error('Fetch error:', error)
    throw error
  }
}, {
  maxAge: 3600
})