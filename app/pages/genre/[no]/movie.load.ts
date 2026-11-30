import { loadGenre } from "~/composables/genre";
import type { Route } from "./+types/movie";

export const load = (async (ctx) => loadGenre("movie", String(ctx.params.no))) satisfies Route.Load;
