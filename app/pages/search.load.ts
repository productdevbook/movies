import { searchShows } from "#server";
import type { Route } from "./+types/search";

export const load = (async (ctx) => {
  const search = typeof ctx.query.s === "string" ? ctx.query.s : "";
  if (!search) return { search, first: undefined, error: undefined };
  try {
    return { search, first: await searchShows({ query: search, page: 1 }), error: undefined };
  } catch (error) {
    return { search, first: undefined, error: String(error) };
  }
}) satisfies Route.Load;
