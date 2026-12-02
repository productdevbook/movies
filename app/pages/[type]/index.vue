<script lang="ts">
import type { PageMeta } from "hamur/app";

export const meta = {
  key: (route) => route.fullPath,
  validate: (route) => ["movie", "tv"].includes(String(route.params.type)),
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { Link, useData } from "@hamur/adapter-vue";
import { computed } from "vue";
import CarouselAutoQuery from "#app/components/carousel/AutoQuery.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";
import { QUERY_LIST } from "#app/constants/lists";
import type { Route } from "./+types/index";

const data = useData<Route.Name>();
const queries = computed(() => QUERY_LIST[data.value.type]);
</script>

<template>
  <div>
    <Link v-if="data.item" :to="`/${data.type}/${data.item.id}`">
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
