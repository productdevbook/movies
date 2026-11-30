import { getMedia, getRecommendations } from "#server";
import { getImage } from "@hamur/image/vue";
import type { LoadHead } from "hamur/app";
import type { MediaType } from "#shared/types";
import type { Route } from "./+types/[id]";

export const load = (async (ctx) => {
  const type = ctx.params.type as MediaType;
  const id = String(ctx.params.id);
  const [item, recommendations] = await Promise.all([getMedia({ type, id }), getRecommendations({ type, id })]);
  return { type, item, recommendations };
}) satisfies Route.Load;

export const head = (({ data }) => ({
  title: data.item.name || data.item.title,
  meta: [
    { name: "description", content: data.item.overview },
    { property: "og:image", content: getImage(`/tmdb${data.item.poster_path}`, { width: 1200, height: 630, fit: "cover" }).url },
  ],
})) satisfies LoadHead<typeof load>;
