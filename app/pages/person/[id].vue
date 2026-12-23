<script lang="ts">
import { param, read } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { getPerson } from "#server";

export const reads = { person: read(getPerson, { id: param("id") }) };

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData, useHead, useSeoMeta } from "@hamur/adapter-vue";
import { getImage } from "@hamur/image/vue";
import PersonDetails from "#app/components/person/Details.vue";
import TheFooter from "#app/components/TheFooter.vue";

const data = useData(reads);

useHead(() => ({ title: data.value.person.name }));
useSeoMeta({
  description: () => data.value.person.biography || data.value.person.name,
  ogTitle: () => data.value.person.name,
  ogDescription: () => data.value.person.biography || data.value.person.name,
  ogImage: () => getImage(`/tmdb${data.value.person.profile_path}`, { width: 1200, height: 630, fit: "cover" }).url,
});
</script>

<template>
  <div>
    <PersonDetails :item="data.person" />
    <TheFooter />
  </div>
</template>
