<script lang="ts">
import { param, read } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { getMedia, getRecommendations } from "#server";
import type { MediaType } from "#app/types";

export const reads = {
  item: read(getMedia, { type: param<MediaType>("type"), id: param("id") }),
  recommendations: read(getRecommendations, { type: param<MediaType>("type"), id: param("id") }),
};

export const meta = {
  key: (route) => route.fullPath,
  validate: (route) => ["movie", "tv"].includes(String(route.params.type)),
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData, useHead, useRoute, useSeoMeta } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";
import { getImage } from "@hamur/image/vue";
import CarouselBase from "#app/components/carousel/Base.vue";
import MediaCard from "#app/components/media/Card.vue";
import MediaDetails from "#app/components/media/Details.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";

const type = useRoute().params.type as MediaType;
const data = useData(reads);
const { t } = useI18n();

useHead(() => ({ title: data.value.item.name || data.value.item.title }));
useSeoMeta({
  description: () => data.value.item.overview,
  ogTitle: () => data.value.item.name || data.value.item.title,
  ogDescription: () => data.value.item.overview,
  ogImage: () => getImage(`/tmdb${data.value.item.poster_path}`, { width: 1200, height: 630, fit: "cover" }).url,
});
</script>

<template>
  <div>
    <MediaHero :item="data.item" />
    <MediaDetails :item="data.item" :type="type" />
    <CarouselBase v-if="data.recommendations.results.length">
      <template #title>
        {{ t("More like this") }}
      </template>
      <MediaCard
        v-for="i of data.recommendations.results"
        :key="i.id"
        :item="i"
        :type="type"
        flex-1 w-40 md:w-60
      />
    </CarouselBase>
    <TheFooter />
  </div>
</template>
