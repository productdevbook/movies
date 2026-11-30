<script setup lang="ts">
import { Link } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";
import { Img } from "@hamur/image/vue";
import { computed } from "vue";
import type { Media, MediaType } from "#shared/types";
import ExternalLinks from "~/components/ExternalLinks.vue";
import { formatLang, formatTime, numberWithCommas } from "~/composables/utils";

const props = withDefaults(defineProps<{
  item: Media;
  type?: MediaType;
}>(), {
  type: "movie",
});

const { t, d } = useI18n();
const externalIds = computed(() => ({ ...props.item.external_ids, homepage: props.item.homepage }));
const directors = computed(() => props.item.credits?.crew.filter((person) => person.job === "Director"));
</script>

<template>
  <div p4 grid="~ cols-[max-content_1fr]" gap-8 items-center ma max-w-300>
    <Img
      :width="400"
      :height="600"
      fit="cover"
      format="webp"
      :src="`/tmdb${item.poster_path}`"
      :alt="item.title || item.name"
      loading="eager"
      preload
      block border="4 gray4/10" w-79 lt-md:hidden
      object-cover aspect="10/16"
    />
    <div lt-md:w="[calc(100vw-2rem)]" flex="~ col" md:p4 gap6>
      <div v-if="item.overview">
        <h2 text-3xl mb4>
          {{ t("Storyline") }}
        </h2>
        <div op80 v-text="item.overview" />
      </div>

      <div text-sm op80>
        <ul grid="~ cols-[max-content_1fr] lg:cols-[max-content_1fr_max-content_1fr] gap3" items-center>
          <template v-if="item.release_date">
            <div>
              {{ t("Release Date") }}
            </div>
            <div>
              {{ d(new Date(item.release_date)) }}
            </div>
          </template>
          <template v-if="item.runtime">
            <div>
              {{ t("Runtime") }}
            </div>

            <div>
              {{ formatTime(item.runtime) }}
            </div>
          </template>
          <template v-if="directors?.length">
            <div>
              {{ t("Director") }}
            </div>

            <div flex="~ row wrap gap1">
              <Link
                v-for="person of directors"
                :key="person.id"
                :to="`/person/${person.id}`"
                bg="gray/10 hover:gray/20" p="x2 y1"
                rounded text-xs
              >
                {{ person.name }}
              </Link>
            </div>
          </template>
          <template v-if="item.budget">
            <div>
              {{ t("Budget") }}
            </div>

            <div>
              ${{ numberWithCommas(item.budget) }}
            </div>
          </template>
          <template v-if="item.revenue">
            <div>
              {{ t("Revenue") }}
            </div>

            <div>
              ${{ numberWithCommas(item.revenue) }}
            </div>
          </template>
          <template v-if="item?.genres?.length">
            <div>
              {{ t("Genre") }}
            </div>

            <div flex="~ row wrap gap1">
              <Link
                v-for="genre of item.genres" :key="genre.id"
                :to="`/genre/${genre.id}/${type}`"
                bg="gray/10 hover:gray/20" p="x2 y1"
                rounded text-xs
              >
                {{ genre.name }}
              </Link>
            </div>
          </template>
          <template v-if="item.status">
            <div>
              {{ t("Status") }}
            </div>

            <div>
              {{ item.status }}
            </div>
          </template>
          <template v-if="item.original_language">
            <div>
              {{ t("Language") }}
            </div>

            <div>
              {{ formatLang(item.original_language) }}
            </div>
          </template>
          <template v-if="item?.production_companies?.length">
            <div>
              {{ t("Production") }}
            </div>

            <div>
              {{ item.production_companies.map(i => i.name).join(', ') }}
            </div>
          </template>
        </ul>
      </div>

      <div>
        <ExternalLinks :links="externalIds" />
      </div>
    </div>
  </div>
</template>
