<script setup lang="ts">
import { Link, useData } from "@hamur/adapter-vue";
import CarouselAutoQuery from "#app/components/carousel/AutoQuery.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";
import { QUERY_LIST } from "#app/constants/lists";
import type { Route } from "./+types/index";

const data = useData<Route.Name>();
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
