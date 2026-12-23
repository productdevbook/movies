<script lang="ts">
import { read } from "@hamur/adapter-vue";
import { getFeatured, listMedia } from "#server";

export const reads = {
  item: read(getFeatured, { type: "movie" }),
  // the first carousel takes this value
  popular: read(listMedia, { type: "movie", query: "popular", page: 1 }),
};
</script>

<script setup lang="ts">
import { Link, useData } from "@hamur/adapter-vue";
import CarouselAutoQuery from "#app/components/carousel/AutoQuery.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";
import { QUERY_LIST } from "#app/constants/lists";

const data = useData(reads);
const queries = [QUERY_LIST.movie[0], QUERY_LIST.tv[0]] as const;
</script>

<template>
  <div>
    <Link v-if="data.item" :to="`/movie/${data.item.id}`">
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
