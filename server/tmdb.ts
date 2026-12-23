import { useTranslation } from "@hamur/i18n/server"
import {
  $fetch,
  createError,
  defineHandler,
  FetchError,
  type HamurEvent,
  useRuntimeConfig,
} from "hamur/server"
import type { Genre, Media, MediaType, PageResult, Person } from "./tmdb-types.ts"
import { isBlocked, withoutBlocked } from "./utils/blocked.ts"
import { isTMDBPath } from "./utils/tmdb-proxy.ts"

type Query = Record<string, string | number | boolean>

async function fetchTMDB<T>(event: HamurEvent, path: string, query: Query = {}): Promise<T> {
  if (!isTMDBPath(path)) throw createError({ status: 400, statusText: "Invalid TMDB path" })
  const { locale } = await useTranslation(event)
  const { apiBaseUrl } = useRuntimeConfig(event)
  try {
    return await $fetch<T>(`${apiBaseUrl}/tmdb/${path}`, {
      query: { ...query, language: locale.language },
      serverCache: { maxAge: 7200 },
    })
  } catch (error) {
    if (error instanceof FetchError && error.status === 404)
      throw createError({ status: 404, message: "Not found on TMDB" })
    throw error
  }
}

export const listMedia = defineHandler({
  method: "GET",
  async handler(
    { type, query, page }: { type: MediaType; query: string; page: number },
    { event },
  ) {
    return withoutBlocked(await fetchTMDB<PageResult<Media>>(event, `${type}/${query}`, { page }))
  },
})

export const getMedia = defineHandler({
  method: "GET",
  async handler({ type, id }: { type: MediaType; id: string }, { event }) {
    if (isBlocked(id))
      throw createError({
        status: 404,
        message: "This media is under copyright restriction and cannot be viewed.",
      })
    return fetchTMDB<Media>(event, `${type}/${id}`, {
      append_to_response: "videos,credits,images,external_ids,release_dates,combined_credits",
      include_image_language: "en",
    })
  },
})

export const getRecommendations = defineHandler({
  method: "GET",
  async handler({ type, id, page = 1 }: { type: MediaType; id: string; page?: number }, { event }) {
    return withoutBlocked(
      await fetchTMDB<PageResult<Media>>(event, `${type}/${id}/recommendations`, { page }),
    )
  },
})

export const getMediaByGenre = defineHandler({
  method: "GET",
  async handler(
    { type, genre, page = 1 }: { type: MediaType; genre: string; page?: number },
    { event },
  ) {
    return withoutBlocked(
      await fetchTMDB<PageResult<Media>>(event, `discover/${type}`, { with_genres: genre, page }),
    )
  },
})

export const getGenreList = defineHandler({
  method: "GET",
  async handler({ type }: { type: MediaType }, { event }) {
    return (await fetchTMDB<{ genres: Genre[] }>(event, `genre/${type}/list`)).genres
  },
})

export const getPerson = defineHandler({
  method: "GET",
  async handler({ id }: { id: string }, { event }) {
    return fetchTMDB<Person>(event, `person/${id}`, {
      append_to_response: "images,combined_credits,external_ids",
      include_image_language: "en",
    })
  },
})

export const searchShows = defineHandler({
  method: "GET",
  async handler({ query, page = 1 }: { query: string; page?: number }, { event }) {
    return withoutBlocked(
      await fetchTMDB<PageResult<Media>>(event, "search/multi", {
        query,
        page,
        include_adult: false,
      }),
    )
  },
})

const HERO_KEYS = [
  "id",
  "title",
  "name",
  "backdrop_path",
  "overview",
  "release_date",
  "runtime",
  "vote_average",
  "vote_count",
] as const

function heroOf(media: Media): Media {
  const trailer = media.videos?.results?.find((video) => video.type === "Trailer")
  const hero = Object.fromEntries(
    HERO_KEYS.filter((key) => media[key] !== undefined).map((key) => [key, media[key]]),
  )
  return { ...hero, ...(trailer ? { videos: { results: [trailer] } } : {}) } as Media
}

export const getFeatured = defineHandler({
  method: "GET",
  async handler({ type }: { type: MediaType }): Promise<Media | undefined> {
    const [first] = (await listMedia({ type, query: "popular", page: 1 })).results
    return first && heroOf(await getMedia({ type, id: String(first.id) }))
  },
})

export const getGenre = defineHandler({
  method: "GET",
  async handler({ type, genre }: { type: MediaType; genre: string }) {
    const [list, first] = await Promise.all([
      getGenreList({ type }),
      getMediaByGenre({ type, genre, page: 1 }),
    ])
    return { type, genre, name: list.find((item) => item.id === Number(genre))?.name, first }
  },
})

export const getSearch = defineHandler({
  method: "GET",
  async handler({ query }: { query?: string }) {
    const search = typeof query === "string" ? query : ""
    if (!search) return { search, first: undefined, error: undefined }
    try {
      return { search, first: await searchShows({ query: search, page: 1 }), error: undefined }
    } catch (error) {
      return { search, first: undefined, error: String(error) }
    }
  },
})
