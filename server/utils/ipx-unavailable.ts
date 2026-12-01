import { createError } from "hamur/server"

const unavailable = () => {
  throw createError({
    status: 501,
    message:
      "Image resizing needs ipx and sharp, which a Cloudflare Worker cannot run; use the public proxy",
  })
}

export const createIPX = unavailable
export const createIPXFetchHandler = unavailable
export const ipxHttpStorage = unavailable
