<script lang="ts">
import { read, searchParam } from "@hamur/adapter-vue";
import type { PageMeta } from "hamur/app";
import { getSearch } from "#server";

export const reads = { page: read(getSearch, { query: searchParam("s") }) };

export const meta = {
  pageTransition: false,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData, useHead, useRouter } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";
import { searchShows } from "#server";
import { computed, onBeforeUnmount, ref, watch } from "vue";
import MediaAutoLoadGrid from "#app/components/media/AutoLoadGrid.vue";

const loaded = useData(reads);
const data = computed(() => loaded.value.page);
const router = useRouter();
const { t } = useI18n();

const input = ref(data.value.search);
const currentSearch = computed(() => data.value.search);
const gridError = ref<unknown>();
const error = computed(() => gridError.value ?? data.value.error);

function search() {
  if (currentSearch.value === input.value) return;
  gridError.value = undefined;
  void router.replace(`/search?s=${encodeURIComponent(input.value)}`, { scroll: false });
}

function retry() {
  gridError.value = undefined;
  void router.refresh();
}

function fetchPage(page: number) {
  return searchShows({ query: currentSearch.value, page });
}

let timer: ReturnType<typeof setTimeout> | undefined;
watch(input, () => {
  clearTimeout(timer);
  timer = setTimeout(search, 200);
});
onBeforeUnmount(() => clearTimeout(timer));

const vFocus = {
  mounted: (el: HTMLElement) => el.focus({ preventScroll: true }),
};

useHead(() => ({ title: `Search: ${currentSearch.value}` }));
</script>

<template>
  <div>
    <div flex bg-gray:10 items-center px6 py4 gap3 sticky>
      <div i-ph:magnifying-glass text-xl op50 />
      <input
        v-model="input"
        v-focus
        type="text"
        text-2xl bg-transparent outline-none w-full
        :placeholder="t('Type to search')"
        @keyup.enter="search"
      >
    </div>
    <div v-if="error" p8 flex flex-col gap-3 items-start>
      <h1 text-4xl text-red>
        {{ t("Error occurred on fetching") }}
      </h1>
      <pre py2>{{ error }}</pre>
      <button n-link border px4 py1 rounded @click="retry">
        {{ t("Retry") }}
      </button>
    </div>
    <MediaAutoLoadGrid
      v-else-if="currentSearch && data.first"
      :key="currentSearch"
      :first="data.first"
      :fetch="fetchPage"
      :count="data.first.total_results"
      type="movie"
      @error="gridError = $event"
    >
      <div>{{ t("Search result for: {currentSearch}", { currentSearch }) }}</div>
    </MediaAutoLoadGrid>
    <div v-else text-4xl p10 font-100 op50 text-center>
      {{ t("Type something to search") }}
    </div>
  </div>
</template>
