import { describe, expect, mock, test } from "bun:test"
import { requestTMDB } from "../server/utils/tmdb-proxy.ts"

const KEY = "TEST_KEY"

function upstream(response: () => Response | Promise<Response>) {
  return mock((_url: URL | RequestInfo, _init?: RequestInit) => Promise.resolve(response()))
}

describe("tmdb proxy", () => {
  test.each([
    "trending/movie/week",
    "movie/123",
    "tv/1/season/2",
    "search/multi",
    "person/12/combined_credits",
    "genre/movie/list",
    "discover/movie",
  ])("passes relative path %s to the TMDB upstream", async (path) => {
    const fetcher = upstream(() => Response.json({ ok: true }))
    const answer = await requestTMDB(
      path,
      new URLSearchParams({ page: "2" }),
      KEY,
      fetcher as unknown as typeof fetch,
    )
    expect(answer).toEqual({ status: 200, body: { ok: true } })
    const url = new URL(String(fetcher.mock.calls[0]![0]))
    expect(`${url.origin}${url.pathname}`).toBe(`https://api.themoviedb.org/3/${path}`)
    expect(url.searchParams.get("api_key")).toBe(KEY)
    expect(url.searchParams.get("page")).toBe("2")
  })

  test.each([
    "http://127.0.0.1:4567/direct",
    "http:/127.0.0.1:9/single-slash",
    "http:/\\/127.0.0.1:4567/mixed-slashes",
    "http:\\\\127.0.0.1:4567\\double-backslash",
    "http:\\127.0.0.1:9/backslash-then-slash",
    "//127.0.0.1:4567/protocol-relative",
    "http:%2F%2F127.0.0.1:4567%2Fencoded",
    "../tmdb/escape",
    "movie/../../other",
    "",
  ])("rejects path %s without fetching it", async (path) => {
    const fetcher = upstream(() => Response.json({}))
    const answer = await requestTMDB(
      path,
      new URLSearchParams(),
      KEY,
      fetcher as unknown as typeof fetch,
    )
    expect(answer.status).toBe(400)
    expect(fetcher).not.toHaveBeenCalled()
  })

  test("masks every occurrence of the API key in upstream errors", async () => {
    const fetcher = mock(() =>
      Promise.reject(
        new Error(`[GET] "https://api.themoviedb.org/3/movie/1?api_key=${KEY}": ${KEY}`),
      ),
    )
    const answer = await requestTMDB(
      "movie/1",
      new URLSearchParams(),
      KEY,
      fetcher as unknown as typeof fetch,
    )
    expect(answer.status).toBe(500)
    expect(JSON.stringify(answer.body)).not.toContain(KEY)
  })

  test("keeps the upstream status and masks the key in its error", async () => {
    const fetcher = upstream(() => new Response("{}", { status: 404, statusText: "Not Found" }))
    const answer = await requestTMDB(
      "movie/1",
      new URLSearchParams(),
      KEY,
      fetcher as unknown as typeof fetch,
    )
    expect(answer.status).toBe(404)
    expect(JSON.stringify(answer.body)).not.toContain(KEY)
  })
})
