<script setup lang="ts">
import { Link, useAsyncData } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";
import { listMedia } from "#server";
import type { QueryItem } from "~/constants/lists";
import CarouselBase from "~/components/carousel/Base.vue";
import MediaCard from "~/components/media/Card.vue";

const props = defineProps<{
  query: QueryItem;
  priority?: boolean;
}>();

const { t } = useI18n();
const { data } = useAsyncData(listMedia, () => ({ type: props.query.type, query: props.query.query, page: 1 }));
</script>

<template>
  <CarouselBase>
    <template #title>
      {{ t.dynamic(query.title) }}
    </template>
    <template #more>
      <Link :to="`/${query.type}/category/${query.query}`" n-link>
        {{ t("Explore more") }}
      </Link>
    </template>
    <MediaCard
      v-for="(i, index) of data?.results || []"
      :key="i.id"
      :item="i"
      :query="query"
      :type="query.type"
      :priority="priority && index < 10"
      flex-1 w-40 md:w-60
    />
  </CarouselBase>
</template>
