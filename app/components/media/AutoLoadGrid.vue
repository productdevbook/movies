<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import type { Media, MediaPage, MediaType } from "#app/types";
import MediaCard from "#app/components/media/Card.vue";
import MediaGrid from "#app/components/media/Grid.vue";

const { first, fetch } = defineProps<{
  first: MediaPage;
  type: MediaType;
  fetch: (page: number) => Promise<MediaPage>;
  count?: number;
}>();

const emit = defineEmits<{ error: [error: unknown] }>();

const { t } = useI18n();

const items = ref<Media[]>([...first.results]);
const tailEl = useTemplateRef<HTMLDivElement>("tailEl");
const isLoading = ref(false);

let page = first.page;
let pages = first.total_pages;

watch(
  () => first,
  (value) => {
    items.value = [...value.results];
    page = value.page;
    pages = value.total_pages;
  },
);

async function loadNext() {
  if (isLoading.value || page >= pages) return;
  isLoading.value = true;
  try {
    const next = await fetch(page + 1);
    page = next.page;
    pages = next.total_pages;
    items.value.push(...next.results);
  } catch (error) {
    pages = page;
    emit("error", error);
  } finally {
    isLoading.value = false;
  }
}

let timer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  timer = setInterval(() => {
    if (!tailEl.value || isLoading.value) return;
    if (tailEl.value.getBoundingClientRect().top - window.innerHeight < 400) void loadNext();
  }, 500);
});

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <div>
    <h1 flex="~" px8 pt8 gap2 text-3xl>
      <slot />
    </h1>
    <div v-if="count != null" px8 op50>
      {{ t("{count} items", { count }) }}
    </div>
    <MediaGrid>
      <MediaCard
        v-for="(item, index) of items"
        :key="item.id"
        :type="type"
        :item="item"
        :priority="index < 10"
      />
    </MediaGrid>
    <div ref="tailEl" />
    <div v-if="isLoading" p10 animate-pulse>
      <div i-carbon:circle-dash text-4xl ma animate-spin />
    </div>
  </div>
</template>
