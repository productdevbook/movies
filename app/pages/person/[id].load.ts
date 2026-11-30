import { getPerson } from "#server";
import { getImage } from "@hamur/image/vue";
import type { LoadHead } from "hamur/app";
import type { Route } from "./+types/[id]";

export const load = (async (ctx) => getPerson({ id: String(ctx.params.id) })) satisfies Route.Load;

export const head = (({ data }) => ({
  title: data.name,
  meta: [
    { name: "description", content: data.biography || data.name },
    { property: "og:image", content: getImage(`/tmdb${data.profile_path}`, { width: 1200, height: 630, fit: "cover" }).url },
  ],
})) satisfies LoadHead<typeof load>;
