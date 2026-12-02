<script lang="ts">
import type { PageMeta } from "hamur/app";

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData } from "@hamur/adapter-vue";
import { listMedia } from "#server";
import MediaAutoLoadGrid from "#app/components/media/AutoLoadGrid.vue";
import type { Route } from "./+types/[query]";

const data = useData<Route.Name>();

function fetchPage(page: number) {
  return listMedia({ type: data.value.type, query: data.value.query, page });
}
</script>

<template>
  <MediaAutoLoadGrid :first="data.first" :fetch="fetchPage" :type="data.type">
    <span case-capital>{{ data.query.replace(/_/g, " ") }}</span>
    <span>{{ data.type === "tv" ? "TV" : "Movies" }}</span>
  </MediaAutoLoadGrid>
</template>
