<script setup lang="ts">
import { getMediaByGenre } from "#server";
import type { Media, MediaPage, MediaType } from "#app/types";
import MediaAutoLoadGrid from "#app/components/media/AutoLoadGrid.vue";

const { type, genre } = defineProps<{
  type: MediaType;
  genre: string;
  name?: string;
  first: MediaPage;
}>();

function fetchPage(page: number) {
  return getMediaByGenre({ type: type, genre: genre, page });
}
</script>

<template>
  <MediaAutoLoadGrid :first="first" :fetch="fetchPage" :type="type">
    {{ type === "tv" ? "TV" : "Movie" }} Genre: {{ name }}
  </MediaAutoLoadGrid>
</template>
