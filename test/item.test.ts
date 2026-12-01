import { describe, expect, test } from "bun:test"
import { getTrailer, getVideoLink } from "../app/composables/item.ts"
import { mockMedia, mockVideo } from "./mocks.ts"

describe("getTrailer", () => {
  test("returns the embed link of the first trailer", () => {
    const media = mockMedia({
      videos: {
        results: [
          mockVideo({ type: "Teaser", key: "teaserKey" }),
          mockVideo({ type: "Trailer", key: "trailerKey" }),
        ],
      },
    })
    expect(getTrailer(media)).toBe(
      "https://www.youtube.com/embed/trailerKey?rel=0&showinfo=0&autoplay=0",
    )
  })

  test("returns null without a trailer", () => {
    expect(
      getTrailer(
        mockMedia({ videos: { results: [mockVideo({ type: "Teaser", key: "teaserKey" })] } }),
      ),
    ).toBeNull()
  })

  test("returns null without videos", () => {
    expect(getTrailer(mockMedia({ videos: { results: [] } }))).toBeNull()
  })
})

describe("getVideoLink", () => {
  test("returns the YouTube embed link of a key", () => {
    expect(getVideoLink(mockVideo({ key: "testKey" }))).toBe(
      "https://www.youtube.com/embed/testKey?rel=0&showinfo=0&autoplay=0",
    )
  })

  test("returns null for an empty key", () => {
    expect(getVideoLink(mockVideo({ key: "" }))).toBeNull()
  })

  test("returns null without a video", () => {
    expect(getVideoLink(undefined)).toBeNull()
  })
})
