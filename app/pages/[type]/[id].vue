<script lang="ts">
import type { PageMeta } from "hamur/app";

export const meta = {
  key: (route) => route.fullPath,
  validate: (route) => ["movie", "tv"].includes(String(route.params.type)),
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";
import CarouselBase from "#app/components/carousel/Base.vue";
import MediaCard from "#app/components/media/Card.vue";
import MediaDetails from "#app/components/media/Details.vue";
import MediaHero from "#app/components/media/Hero.vue";
import TheFooter from "#app/components/TheFooter.vue";
import type { Route } from "./+types/[id]";

const data = useData<Route.Name>();
const { t } = useI18n();
</script>

<template>
  <div>
    <MediaHero :item="data.item" />
    <MediaDetails :item="data.item" :type="data.type" />
    <CarouselBase v-if="data.recommendations.results.length">
      <template #title>
        {{ t("More like this") }}
      </template>
      <MediaCard
        v-for="i of data.recommendations.results"
        :key="i.id"
        :item="i"
        :type="data.type"
        flex-1 w-40 md:w-60
      />
    </CarouselBase>
    <TheFooter />
  </div>
</template>
