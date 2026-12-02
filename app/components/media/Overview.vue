<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import type { Media, MediaType } from "#app/types";
import CarouselBase from "#app/components/carousel/Base.vue";
import MediaInfo from "#app/components/media/Info.vue";
import PersonCard from "#app/components/person/Card.vue";

defineProps<{
  item: Media;
  type: MediaType;
}>();

const { t } = useI18n();
</script>

<template>
  <MediaInfo :item="item" :type="type" />
  <CarouselBase v-if="item.credits?.cast?.length">
    <template #title>
      {{ t("Cast") }}
    </template>
    <PersonCard
      v-for="i of item.credits?.cast"
      :key="i.id"
      :item="i"
      flex-1 w-50
    />
  </CarouselBase>
</template>
