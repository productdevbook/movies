<script lang="ts">
import { param, read } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { listMedia } from "#server";
import type { MediaType } from "#app/types";

export const reads = {
  first: read(listMedia, { type: param<MediaType>("type"), query: param("query"), page: 1 }),
};

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData, useRoute } from "@hamur/adapter-vue";
import MediaAutoLoadGrid from "#app/components/media/AutoLoadGrid.vue";

const params = useRoute().params;
const type = params.type as MediaType;
const query = String(params.query);
const data = useData(reads);

function fetchPage(page: number) {
  return listMedia({ type, query, page });
}
</script>

<template>
  <MediaAutoLoadGrid :first="data.first" :fetch="fetchPage" :type="type">
    <span case-capital>{{ query.replace(/_/g, " ") }}</span>
    <span>{{ type === "tv" ? "TV" : "Movies" }}</span>
  </MediaAutoLoadGrid>
</template>
