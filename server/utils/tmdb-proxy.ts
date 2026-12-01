export const TMDB_API_URL = "https://api.themoviedb.org/3"

const TMDB_PATH = /^[\w-]+(?:\/[\w-]+)*$/

export function isTMDBPath(path: string): boolean {
  return TMDB_PATH.test(path)
}

export function maskKey(text: string, apiKey: string): string {
  return apiKey ? text.replaceAll(apiKey, "***") : text
}

export interface TMDBAnswer {
  status: number
  body: unknown
}

export async function requestTMDB(
  path: string,
  query: URLSearchParams,
  apiKey: string,
  fetcher: typeof fetch = fetch,
): Promise<TMDBAnswer> {
  if (!isTMDBPath(path)) return { status: 400, body: { error: "Invalid TMDB path" } }
  const url = new URL(`${TMDB_API_URL}/${path}`)
  url.searchParams.set("api_key", apiKey)
  url.searchParams.set("language", "en-US")
  for (const [name, value] of query) url.searchParams.set(name, value)
  try {
    const response = await fetcher(url, { headers: { accept: "application/json" } })
    if (!response.ok)
      return {
        status: response.status,
        body: {
          error: maskKey(`[GET] "${url}": ${response.status} ${response.statusText}`, apiKey),
        },
      }
    return { status: 200, body: await response.json() }
  } catch (error) {
    return { status: 500, body: { error: maskKey(String(error), apiKey) } }
  }
}
