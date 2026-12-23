<script lang="ts">
import { param, read } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { getFeatured, listMedia } from "#server";
import type { MediaType } from "#app/types";

export const reads = {
  item: read(getFeatured, { type: param<MediaType>("type") }),
  // the first carousel takes this value
  popular: read(listMedia, { type: param<MediaType>("type"), query: "popular", page: 1 }),
};

export const meta = {
  key: (route) => route.fullPath,
  validate: (route) => ["movie", "tv"].includes(String(route.params.type)),
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { Link, useData, useHead, useRoute } from "@hamur/adapter-vue";
import CarouselAutoQuery from "#app/components/carousel/AutoQuery.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";
import { QUERY_LIST } from "#app/constants/lists";

const type = useRoute().params.type as MediaType;
const data = useData(reads);
const queries = QUERY_LIST[type];

useHead({ title: type === "movie" ? "Movies" : "TV Shows" });
</script>

<template>
  <div>
    <Link v-if="data.item" :to="`/${type}/${data.item.id}`">
      <MediaHero :item="data.item" />
    </Link>
    <CarouselAutoQuery
      v-for="(query, index) of queries"
      :key="query.type + query.query"
      :query="query"
      :priority="index === 0"
    />
    <TheFooter />
  </div>
</template>
