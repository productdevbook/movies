<p align="center"><img src="public/hamur.svg" width="72" height="72" alt="Hamur"></p>

<h1 align="center">Hamur Movies</h1>

<p align="center">
  <a href="https://github.com/nuxt/movies">Nuxt Movies</a>, rebuilt on <a href="https://server.hamur.dev">Hamur</a> with Vue.
</p>

<p align="center">
  <a href="https://hamur-movies.srvrun.workers.dev"><b>Live demo</b></a> &nbsp;·&nbsp;
  <a href="https://server.hamur.dev"><b>Hamur docs</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/nuxt/movies"><b>Original</b></a>
</p>

A TMDB client: trending rows, movie and TV lists, detail pages with videos, photos and cast, people, genres, search with infinite load, 14 languages. Same app as the original, every page server-rendered, running on a Cloudflare Worker.

## Run

Hamur is not on npm yet, so the app links it from a framework checkout in `../cati`.

```sh
bun run setup   # link Hamur and install
bun run dev     # http://localhost:3000
bun run build && bun run start
```

## Deploy

```sh
bunx hamur build --mode cloudflare
bunx wrangler deploy --config .output/wrangler.json
```

## From Nuxt to Hamur

| Nuxt Movies | Hamur Movies |
|---|---|
| `nuxt.config.ts` | `hamur.config.ts` |
| auto-imports | explicit imports in every file |
| `app/error.vue`, `clearError({ redirect: '/' })` | `app/error.vue`, `useError()` and `clearError({ redirect: "/" })` from `@hamur/adapter-vue` |
| `NuxtLink`, `v-slot="{ isActive }"` | `Link`, `custom` with `v-slot="{ attrs, active }"` |
| top-level `await` of composables in pages | an `x.load.ts` beside each page, read with `useData()` |
| `app/composables/tmdb.ts` (`$fetch`, LRU cache, `useState`) | handlers in `server/tmdb.ts`, called from loads and components through `#server`; `$fetch` with `serverCache` keeps the upstream answers for 2 hours |
| `language` from `useNuxtApp().$i18n.locale` | the handler reads the request's locale with `useTranslation(event)` from `@hamur/i18n/server` |
| `CarouselAutoQuery` awaiting `listMedia` | `useAsyncData(listMedia, input)`, primed by the page's load |
| `useHead` with `$img(...)` in pages | `head` exported from the load file, with `getImage` from `@hamur/image/vue` |
| `definePageMeta({ key, validate, pageTransition })` | `export const meta = { key, validate, pageTransition } satisfies PageMeta` |
| `@nuxtjs/i18n`, `no_prefix`, `detectBrowserLanguage` | `@hamur/i18n`, `strategy: "no_prefix"`: `?locale`, the `hamur_locale` cookie, then `Accept-Language` |
| `internationalization/*.json`, `$t` | `locales/<code>.json`, `t` from `useI18n()` |
| `setLocale` in the language switcher | `useApp().i18n.setLocale(code)` |
| `@nuxt/image` with the `ipx` provider | `@hamur/image` with `app/image-provider.ts`, which writes the same ipx URLs |
| `<NuxtImg width height>` | `<Img :width :height fit="cover">` |
| `routeRules['/**'].cache` and `server/plugins/cache-control.ts` | `routeRules["/**"]: { cache: { maxAge: 120 } }`; under `no_prefix` the cache keeps one entry per locale and answers `Cache-Control: private` |
| `server/api/index.ts` | `apiIndex` in `server/proxy.ts`, a raw route at `/api` |
| `proxy/` (a separate Nitro app) | `tmdbProxy` and `ipxProxy` in `server/proxy.ts`, raw routes at `/tmdb/**` and `/ipx/**` |
| `vue-router-better-scroller` on `#app-scroller` | `app/router.options.ts` scrolls `#app-scroller` to the top; `data-hamur-scroll-restore` brings it back on back and forward |
| `@vueuse/core` (`onKeyDown`, `onClickOutside`, `useIntervalFn`, `useDebounceFn`) | plain listeners and timers in the components |
| `@unocss/nuxt` | `@unocss/postcss` under `@hamur/css` |
| Vitest and `@nuxt/test-utils` | `bun test` |

## License

MIT. Original © Nuxt Team.
