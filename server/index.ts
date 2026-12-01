import { defineServer } from "hamur/server"

export { apiIndex, ipxProxy, tmdbProxy } from "./proxy.ts"
export {
  getGenreList,
  getMedia,
  getMediaByGenre,
  getPerson,
  getRecommendations,
  listMedia,
  searchShows,
} from "./tmdb.ts"

export default defineServer({})
