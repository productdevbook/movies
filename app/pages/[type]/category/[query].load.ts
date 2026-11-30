import { listMedia } from "#server";
import type { MediaType } from "#shared/types";
import type { Route } from "./+types/[query]";

export const load = (async (ctx) => {
  const type = (ctx.params.type || "movie") as MediaType;
  const query = String(ctx.params.query);
  return { type, query, first: await listMedia({ type, query, page: 1 }) };
}) satisfies Route.Load;
