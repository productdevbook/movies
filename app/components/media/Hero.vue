<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import { Img } from "@hamur/image/vue";
import { computed } from "vue";
import type { Media } from "#app/types";
import StarsRate from "#app/components/StarsRate.vue";
import { getTrailer, useIframeModal } from "#app/composables/item";
import { formatTime, formatVote } from "#app/composables/utils";

const { item } = defineProps<{
  item: Media;
}>();

const { t } = useI18n();
const trailer = computed(() => getTrailer(item));

const showModal = useIframeModal();
function playTrailer() {
  if (trailer.value) showModal(trailer.value);
}
</script>

<template>
  <div :key="item.id" relative class="aspect-ratio-3/2 lg:aspect-ratio-25/9" bg-black>
    <div
      absolute top-0 right-0
      lt-lg="left-0"
      lg="bottom-0 left-1/3"
    >
      <Img
        :width="1220"
        :height="659"
        sizes="100vw lg:67vw"
        fit="cover"
        format="webp"
        :src="`/tmdb${item.backdrop_path}`"
        :alt="item.title || item.name"
        loading="eager"
        preload
        h-full w-full object-cover
      />
    </div>
    <div
      absolute bottom-0 left-0 top-0 px-10 justify-center
      flex="~ col"
      lt-lg="bg-gradient-to-t right-0 p10"
      lg="px25 w-2/3 bg-gradient-to-r"
      from-black via-black to-transparent
    >
      <div>
        <h1 mt-2 text-3xl md:text-4xl lg:text-5xl line-clamp-2>
          {{ item.title || item.name }}
        </h1>
        <div flex="~ row wrap" gap2 items-center mt4>
          <StarsRate w-25 :value="item.vote_average" />
          <div class="op50 hidden md:block">
            {{ formatVote(item.vote_average) }}
          </div>
          <span class="op50 hidden md:block">·</span>
          <div class="op50 hidden md:block">
            {{ t("{numberOfReviews} Reviews", { numberOfReviews: formatVote(item.vote_count) }) }}
          </div>
          <span v-if="item.release_date" op50>·</span>
          <div v-if="item.release_date" op50>
            {{ item.release_date.slice(0, 4) }}
          </div>
          <span v-if="item.runtime" op50>·</span>
          <div v-if="item.runtime" op50>
            {{ formatTime(item.runtime) }}
          </div>
        </div>
        <p class="mt-2 op80 leading-relaxed of-hidden line-clamp-3 md:line-clamp-5 text-xs md:text-base">
          {{ item.overview }}
        </p>
        <div v-if="trailer" class="py5 display-none lg:block">
          <button
            type="button"
            flex="~ gap2" items-center p="x2 y1" lg:p="x4 y2"
            bg="gray/15 hover:gray/20"
            border border-base
            :title="t('Watch Trailer')"
            @click.prevent.stop="playTrailer()"
          >
            <div i-ph-play />
            {{ t("Watch Trailer") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
