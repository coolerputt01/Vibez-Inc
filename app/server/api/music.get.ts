export default cachedEventHandler(async () => {
  const config = useRuntimeConfig()

  const token = config.spotifyToken
    const albumUrl =
    "https://api.spotify.com/v1/artists/4zmZ8lVLzGc84S4v2B1rLx/albums?include_groups=album%2Csingle&market=NG"

  const albumResponse = await fetch(albumUrl, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (!albumResponse.ok) {
    const error = await albumResponse.text()
    console.error(error)
    throw createError({
      statusCode: albumResponse.status,
      statusMessage: error
    })
  }

  const albums = await albumResponse.json()

  const seen = new Set()
  const tracks = []

  for (const album of albums.items) {

    const trackResponse = await fetch(
      `https://api.spotify.com/v1/albums/${album.id}/tracks`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const trackData = await trackResponse.json()

    if (!trackResponse.ok) {
      console.error(trackData)
      continue
    }

    for (const track of trackData.items) {

      if (!seen.has(track.id)) {
        seen.add(track.id)

        tracks.push({
          id: track.id,
          name: track.name,
          duration_ms: track.duration_ms,
          preview_url: track.preview_url,

          external_urls: {
            spotify: `https://open.spotify.com/track/${track.id}`
          },

          artists: track.artists,

          album: {
            name: album.name,
            images: album.images,
            release_date: album.release_date
          }
        })
      }

    }
  }

  return tracks
}, {
  maxAge: 3600
})