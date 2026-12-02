import { getGenreList, getMediaByGenre } from "#server"
import type { MediaType } from "#app/types"

export async function loadGenre(type: MediaType, genre: string) {
  const [list, first] = await Promise.all([
    getGenreList({ type }),
    getMediaByGenre({ type, genre, page: 1 }),
  ])
  return { type, genre, name: list.find((item) => item.id === Number(genre))?.name, first }
}
