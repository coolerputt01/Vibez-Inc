// server/utils/spotify.ts
let cachedToken: string | null = null
let tokenExpiry = 0

export async function getSpotifyToken() {
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken

  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET

  const res = await $fetch<{ access_token: string; expires_in: number }>(
    'https://accounts.spotify.com/api/token',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
      },
      body: 'grant_type=client_credentials',
    }
  )

  cachedToken = res.access_token
  tokenExpiry = Date.now() + (res.expires_in - 60) * 1000 // refresh 1 min early
  return cachedToken
}