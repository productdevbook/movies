<script lang="ts">
import { param, read } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { getGenre } from "#server";

export const reads = { page: read(getGenre, { type: "movie", genre: param("no") }) };

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData } from "@hamur/adapter-vue";
import GenreGrid from "#app/components/media/GenreGrid.vue";

const data = useData(reads);
</script>

<template>
  <GenreGrid v-bind="data.page" />
</template>
