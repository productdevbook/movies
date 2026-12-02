import { loadGenre } from "#app/composables/genre"
import type { Route } from "./+types/tv"

export const load = (async (ctx) => loadGenre("tv", String(ctx.params.no))) satisfies Route.Load
