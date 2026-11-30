import type { getMedia, getPerson, listMedia } from "#server";

export type Media = Awaited<ReturnType<typeof getMedia>>;
export type MediaPage = Awaited<ReturnType<typeof listMedia>>;
export type MediaType = Parameters<typeof listMedia>[0]["type"];
export type Person = Awaited<ReturnType<typeof getPerson>>;
export type Video = NonNullable<Media["videos"]>["results"][number];
export type Image = NonNullable<Media["images"]>["backdrops"][number];
export type ExternalIds = NonNullable<Media["external_ids"]>;
