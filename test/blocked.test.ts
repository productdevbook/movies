import { describe, expect, test } from "bun:test"
import { isBlocked, withoutBlocked } from "../server/utils/blocked.ts"
import { mockMedia } from "./mocks.ts"

describe("blocked media", () => {
  test("blocks listed ids given as a number or a string", () => {
    expect(isBlocked(66046)).toBe(true)
    expect(isBlocked("229955")).toBe(true)
    expect(isBlocked(550)).toBe(false)
  })

  test("drops blocked media from a page and keeps the rest in order", () => {
    const page = {
      page: 1,
      total_pages: 1,
      total_results: 3,
      results: [mockMedia({ id: "1" }), mockMedia({ id: "66046" }), mockMedia({ id: "2" })],
    }
    expect(withoutBlocked(page).results.map((media) => media.id)).toEqual(["1", "2"])
    expect(page.results).toHaveLength(3)
  })
})
