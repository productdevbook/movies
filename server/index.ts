import { defineServer } from "hamur/server"

export { apiIndex, ipxProxy, tmdbProxy } from "./proxy.ts"
export {
  getFeatured,
  getGenre,
  getMedia,
  getMediaByGenre,
  getPerson,
  getRecommendations,
  getSearch,
  listMedia,
  searchShows,
} from "./tmdb.ts"

export default defineServer({})
