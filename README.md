# Hamur Movies

[Nuxt Movies](https://github.com/nuxt/movies) rebuilt on Hamur with Vue. It is the same TMDB client: home rows and hero, movie and TV lists, detail pages with overview, videos and photos, cast, similar titles, person and genre pages, search with infinite load, the trailer and photo modals, 14 languages and images resized through the movies proxy's ipx. The original is MIT, © Nuxt Team; this port keeps its license.

## Run it

Hamur is not published yet, so the app links its packages from a checkout of the framework in `../cati`, next to this folder. Once Hamur is on npm, these become plain npm dependencies.

```sh
bun run setup
bun run dev
```

`bun run setup` (`scripts/setup.sh`) runs `bun install` in `../cati`, so the linked sources find their own imports in its `node_modules`; then `bun link` in `packages/hamur`, `adapter-vue`, `css`, `fonts`, `i18n` and `image`; then `bun install` here, which installs them through the `link:` entries of `package.json` (`"hamur": "link:hamur"`, `"@hamur/i18n": "link:@hamur/i18n"` …). Set `HAMUR_DIR` to use a checkout elsewhere. A `file:` dependency does not work: the packages' `"hamur": "workspace:*"` peer fails with `Workspace dependency "hamur" not found`.

| Script | Does |
|---|---|
| `bun run setup` | links the Hamur packages and installs |
| `bun run dev` | `hamur dev` on http://localhost:3000 |
| `bun run build` | `hamur build` into `.output/` |
| `bun run start` | `hamur preview`, serves the build |
| `bun test` | the unit tests in `test/` |
| `bun run typecheck` | `hamur typecheck` (vue-tsc) |

By default the app reads TMDB and the images from the public proxy `https://movies-proxy.vercel.app`, as the original does. To serve the proxy from this app instead, build with `MOVIES_API_URL=` (empty) and start the server with `TMDB_API_KEY=<your key>`: `/tmdb/**` and `/ipx/**` then answer here, and without the key they answer 404.

## Deploy to Cloudflare Workers

Live at https://hamur-movies.srvrun.workers.dev.

```sh
bunx hamur build --mode cloudflare
bunx wrangler deploy --config .output/wrangler.json
```

The `cloudflare` mode (`$env.cloudflare` in `hamur.config.ts`) selects the `cloudflare` preset and swaps `ipx` for a stub that answers 501, since a Worker cannot run `sharp`; the app keeps reading TMDB and images from the public proxy, so nothing else changes.

## Styling

UnoCSS runs through its PostCSS plugin, `@unocss/postcss`, under `@hamur/css`: `hamur.config.ts` adds the plugin to `cssCompilers.postcss.plugins`, `app/styles/uno.css` holds `@unocss;`, and `uno.config.ts` keeps the original shortcuts, the `primary` color and the presets (Wind3, Attributify, Icons, Typography). The DM Sans, DM Serif Display and DM Mono fonts come from `@hamur/fonts` instead of the web-fonts preset, so they are self-hosted at build time.

## From Nuxt to Hamur

| Nuxt Movies | Hamur Movies |
|---|---|
| `nuxt.config.ts` | `hamur.config.ts` |
| auto-imports | explicit imports in every file |
| `app/app.vue` with `<NuxtPage :key="locale">` | `app/app.vue` with `<Outlet :key="locale.code">` |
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
