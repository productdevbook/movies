import { getImage } from "@hamur/image/vue"
import type { Load, LoadHead } from "hamur/app"
import { getPerson } from "#server"

export const load = (async (ctx) => ({
  person: await getPerson({ id: String(ctx.params.id) }),
})) satisfies Load

export const head = (({ data }) => ({
  title: data.person.name,
  seo: {
    description: data.person.biography || data.person.name,
    ogTitle: data.person.name,
    ogDescription: data.person.biography || data.person.name,
    ogImage: getImage(`/tmdb${data.person.profile_path}`, {
      width: 1200,
      height: 630,
      fit: "cover",
    }).url,
  },
})) satisfies LoadHead<typeof load>
