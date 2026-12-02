<script lang="ts">
import type { PageMeta } from "hamur/app";

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData } from "@hamur/adapter-vue";
import GenreGrid from "#app/components/media/GenreGrid.vue";
import type { Route } from "./+types/movie";

const data = useData<Route.Name>();
</script>

<template>
  <GenreGrid :type="data.type" :genre="data.genre" :name="data.name" :first="data.first" />
</template>
