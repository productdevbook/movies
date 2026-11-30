import { getMedia, listMedia } from "#server";
import type { LoadHead } from "hamur/app";
import type { MediaType } from "#shared/types";
import { QUERY_LIST } from "~/constants/lists";
import type { Route } from "./+types/index";

export const load = (async (ctx) => {
  const type = ctx.params.type as MediaType;
  const input = { type, query: QUERY_LIST[type][0].query, page: 1 };
  const list = await listMedia(input);
  ctx.prime(listMedia, input, list);
  const first = list.results[0];
  return { type, item: first ? await getMedia({ type, id: String(first.id) }) : undefined };
}) satisfies Route.Load;

export const head = (({ data }) => ({ title: data.type === "movie" ? "Movies" : "TV Shows" })) satisfies LoadHead<typeof load>;
