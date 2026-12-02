import { getMedia, listMedia } from "#server"
import { QUERY_LIST } from "#app/constants/lists"
import type { Media } from "#app/types"
import type { Route } from "./+types/index"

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

export const load = (async (ctx) => {
  const input = { type: QUERY_LIST.movie[0].type, query: QUERY_LIST.movie[0].query, page: 1 }
  const list = await listMedia(input)
  ctx.prime(listMedia, input, list)
  const first = list.results[0]
  return {
    item: first ? heroOf(await getMedia({ type: "movie", id: String(first.id) })) : undefined,
  }
}) satisfies Route.Load
