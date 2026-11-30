import { getMedia, listMedia } from "#server";
import { QUERY_LIST } from "~/constants/lists";
import type { Route } from "./+types/index";

export const load = (async (ctx) => {
  const input = { type: QUERY_LIST.movie[0].type, query: QUERY_LIST.movie[0].query, page: 1 };
  const list = await listMedia(input);
  ctx.prime(listMedia, input, list);
  const first = list.results[0];
  return { item: first ? await getMedia({ type: "movie", id: String(first.id) }) : undefined };
}) satisfies Route.Load;
