<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import { ref } from "vue";
import type { Media, MediaType } from "#app/types";
import MediaOverview from "#app/components/media/Overview.vue";
import MediaPhotos from "#app/components/media/Photos.vue";
import MediaVideos from "#app/components/media/Videos.vue";

defineProps<{
  item: Media;
  type: MediaType;
}>();

const { t } = useI18n();
const tab = ref<"overview" | "videos" | "photos">("overview");
</script>

<template>
  <div flex items-center justify-center gap8 py6>
    <button n-tab :class="{ 'n-tab-active': tab === 'overview' }" @click="tab = 'overview'">
      {{ t("Overview") }}
    </button>
    <button n-tab :class="{ 'n-tab-active': tab === 'videos' }" @click="tab = 'videos'">
      {{ t("Videos") }}
    </button>
    <button n-tab :class="{ 'n-tab-active': tab === 'photos' }" @click="tab = 'photos'">
      {{ t("Media Photos") }}
    </button>
  </div>
  <MediaOverview v-if="tab === 'overview'" :item="item" :type="type" />
  <MediaVideos v-if="tab === 'videos'" :item="item" />
  <MediaPhotos v-if="tab === 'photos'" :item="item" />
</template>
