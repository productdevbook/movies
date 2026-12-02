<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import { ref } from "vue";
import type { Person } from "#app/types";
import MediaCard from "#app/components/media/Card.vue";
import MediaGrid from "#app/components/media/Grid.vue";
import PersonCredits from "#app/components/person/Credits.vue";
import PersonInfo from "#app/components/person/Info.vue";
import PersonPhotos from "#app/components/person/Photos.vue";

defineProps<{
  item: Person;
}>();

const { t } = useI18n();
const tab = ref<"known" | "credits" | "photos">("known");
</script>

<template>
  <PersonInfo :item="item" />
  <div flex items-center justify-center gap8 py6>
    <button n-tab :class="{ 'n-tab-active': tab === 'known' }" data-testid="tab-known" @click="tab = 'known'">
      {{ t("Known For") }}
    </button>
    <button n-tab :class="{ 'n-tab-active': tab === 'credits' }" data-testid="tab-credits" @click="tab = 'credits'">
      {{ t("Credits") }}
    </button>
    <button n-tab :class="{ 'n-tab-active': tab === 'photos' }" data-testid="tab-photos" @click="tab = 'photos'">
      {{ t("Person Photos") }}
    </button>
  </div>
  <MediaGrid v-if="tab === 'known'" data-testid="media-grid">
    <template
      v-for="i of item.combined_credits?.cast"
      :key="i.id"
    >
      <MediaCard
        v-if="i.release_date"
        :item="i"
        type="movie"
        data-testid="media-card"
      />
    </template>
  </MediaGrid>
  <PersonCredits v-if="tab === 'credits'" :item="item" data-testid="person-credits" />
  <PersonPhotos v-if="tab === 'photos'" :item="item" data-testid="person-photos" />
</template>
