import {
  createError,
  defineHandler,
  getRequestURL,
  getRouterParam,
  useRuntimeEnv,
} from "hamur/server"
import { requestTMDB } from "./utils/tmdb-proxy.ts"

type FetchHandler = (request: Request) => Response | Promise<Response>

let ipx: Promise<FetchHandler> | undefined

function ipxHandler(): Promise<FetchHandler> {
  return (ipx ??= import("ipx").then(({ createIPX, createIPXFetchHandler, ipxHttpStorage }) =>
    createIPXFetchHandler(
      createIPX({
        maxAge: 3600,
        alias: {
          "/tmdb": "https://image.tmdb.org/t/p/original/",
          "/youtube": "https://img.youtube.com/",
        },
        storage: ipxHttpStorage({ domains: ["image.tmdb.org", "img.youtube.com"] }),
      }),
    ),
  ))
}

function apiKey(): string {
  const key = useRuntimeEnv().TMDB_API_KEY
  if (!key) throw createError({ status: 404 })
  return key
}

export const tmdbProxy = defineHandler({
  route: "/tmdb/**:path",
  method: "GET",
  raw: true,
  async handler(_input, { event }) {
    const key = apiKey()
    const path = getRouterParam(event, "path")
    const { status, body } = await requestTMDB(
      typeof path === "string" ? path : "",
      getRequestURL(event).searchParams,
      key,
    )
    return Response.json(body, { status })
  },
})

export const ipxProxy = defineHandler({
  route: "/ipx/**:path",
  method: "GET",
  raw: true,
  async handler(_input, { event }) {
    apiKey()
    const url = new URL(event.request.url)
    url.pathname = url.pathname.replace(/^\/ipx(?=\/|$)/, "")
    return (await ipxHandler())(new Request(url, event.request))
  },
})

export const apiIndex = defineHandler({
  route: "/api",
  method: "GET",
  raw: true,
  handler: () =>
    new Response("Hamur Movies API", { headers: { "content-type": "text/plain; charset=utf-8" } }),
})
