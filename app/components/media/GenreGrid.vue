<script setup lang="ts">
import { getMediaByGenre } from "#server";
import type { Media, MediaPage, MediaType } from "~/types";
import MediaAutoLoadGrid from "~/components/media/AutoLoadGrid.vue";

const props = defineProps<{
  type: MediaType;
  genre: string;
  name?: string;
  first: MediaPage;
}>();

function fetchPage(page: number) {
  return getMediaByGenre({ type: props.type, genre: props.genre, page });
}
</script>

<template>
  <MediaAutoLoadGrid :first="first" :fetch="fetchPage" :type="type">
    {{ type === "tv" ? "TV" : "Movie" }} Genre: {{ name }}
  </MediaAutoLoadGrid>
</template>
