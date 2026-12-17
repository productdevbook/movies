import { resolve } from "node:path"
import unocss from "@unocss/postcss"
import type { BunPlugin } from "bun"
import css from "@hamur/css"
import fonts from "@hamur/fonts"
import i18n from "@hamur/i18n"
import image from "@hamur/image"
import { defineConfig } from "hamur"
import unoConfig from "./uno.config.ts"

const ipxUnavailable: BunPlugin = {
  name: "ipx-unavailable",
  setup(builder) {
    builder.onResolve({ filter: /^ipx$/ }, () => ({
      path: resolve(import.meta.dir, "server/utils/ipx-unavailable.ts"),
    }))
  },
}

const apiBaseUrl = process.env.MOVIES_API_URL ?? "https://movies-proxy.vercel.app"
const siteUrl = "https://hamur-movies.srvrun.workers.dev"

export default defineConfig(({ mode }) => ({
  framework: "vue",
  site: { url: siteUrl, name: "Hamur Movies", env: "production" },
  use: [
    css({
      postcss: {
        plugins: [unocss({ cwd: import.meta.dir, configOrPath: unoConfig })],
      },
    }),
    fonts({
      families: [
        { name: "DM Sans", provider: "google" },
        { name: "DM Serif Display", provider: "google" },
        { name: "DM Mono", provider: "google" },
      ],
    }),
    i18n({
      locales: [
        { code: "en", language: "en", name: "English" },
        { code: "fa-ir", language: "fa-IR", name: "فارسی" },
        { code: "de-de", language: "de-DE", name: "Deutsch" },
        { code: "es-es", language: "es-ES", name: "Español" },
        { code: "it", language: "it", name: "Italiano" },
        { code: "ja", language: "ja", name: "日本語" },
        { code: "zh-cn", language: "zh-CN", name: "简体中文" },
        { code: "pt-pt", language: "pt-PT", name: "Português" },
        { code: "pt-br", language: "pt-BR", name: "Português do Brasil" },
        { code: "ru-ru", language: "ru-RU", name: "Русский" },
        { code: "fr-fr", language: "fr-FR", name: "Français" },
        { code: "uk-ua", language: "uk-UA", name: "Українська" },
        { code: "vi", language: "vi", name: "Tiếng Việt" },
        { code: "km", language: "km", name: "ភាសាខ្មែរ" },
      ],
      defaultLocale: "en",
      strategy: "no_prefix",
      fallback: "default",
    }),
    image({
      provider: "proxy",
      providers: {
        proxy: { provider: "./app/image-provider.ts", options: { baseURL: `${apiBaseUrl}/ipx` } },
      },
      format: ["webp"],
      widths: [400, 500, 800, 1000, 1200, 1220, 2440],
    }),
  ],
  runtimeConfig: {
    apiBaseUrl,
  },
  server: { cache: { defaults: { maxResolveTime: 10 } } },
  routeRules: {
    "/**": { cache: { maxAge: 120 } },
    "/tmdb/**": { cors: true, swr: 3600 },
    "/ipx/**": { cors: true, cache: false },
  },
  preset: mode === "cloudflare" ? "cloudflare" : undefined,
  build:
    mode === "cloudflare"
      ? { external: [], plugins: [ipxUnavailable] }
      : { external: ["ipx", "sharp"] },
  app: {
    head: {
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "description", content: "A TMDB client built with Hamur, ported from Nuxt Movies" },
        { property: "og:title", content: "Hamur Movies: Nuxt Movies, rebuilt on Hamur" },
        {
          property: "og:description",
          content: "A TMDB client, server-rendered on a Cloudflare Worker, in 14 languages.",
        },
        { property: "og:image", content: `${siteUrl}/social-card.png` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [{ rel: "icon", type: "image/svg+xml", href: "/hamur.svg" }],
    },
  },
}))
