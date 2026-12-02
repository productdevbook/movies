import { getImage } from "@hamur/image/vue"
import type { Load, LoadHead } from "hamur/app"
import { getMedia, getRecommendations } from "#server"
import type { MediaType } from "#app/types"

export const load = (async (ctx) => {
  const type = ctx.params.type as MediaType
  const id = String(ctx.params.id)
  const [item, recommendations] = await Promise.all([
    getMedia({ type, id }),
    getRecommendations({ type, id }),
  ])
  return { type, item, recommendations }
}) satisfies Load

export const head = (({ data }) => ({
  title: data.item.name || data.item.title,
  seo: {
    description: data.item.overview,
    ogTitle: data.item.name || data.item.title,
    ogDescription: data.item.overview,
    ogImage: getImage(`/tmdb${data.item.poster_path}`, { width: 1200, height: 630, fit: "cover" })
      .url,
  },
})) satisfies LoadHead<typeof load>
