<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import type { Media } from "#app/types";
import PhotoCard from "#app/components/photo/Card.vue";
import { useImageModal } from "#app/composables/item";

defineProps<{
  item: Media;
}>();

const { t } = useI18n();
const show = useImageModal();
</script>

<template>
  <div flex="~ col" px4 md:px16 py8 gap6>
    <div flex gap-2 items-baseline>
      <div text-2xl>
        {{ t("Backdrops") }}
      </div>
      <div text-sm op50>
        {{ t("{numberOfImages} Images", { numberOfImages: item.images?.backdrops?.length ?? 0 }) }}
      </div>
    </div>
    <div grid="~ cols-minmax-20rem" gap4>
      <PhotoCard
        v-for="(i, idx) of item.images?.backdrops"
        :key="i.file_path"
        :item="i"
        class="aspect-16/9"
        w-full
        @click="show(item.images!.backdrops, idx)"
      />
    </div>
    <div flex mt-10 gap-2 items-baseline>
      <div text-2xl>
        {{ t("Posters") }}
      </div>
      <div text-sm op50>
        {{ t("{numberOfImages} Images", { numberOfImages: item.images?.posters?.length ?? 0 }) }}
      </div>
    </div>
    <div grid="~ cols-minmax-10rem lg:cols-minmax-15rem" gap4>
      <PhotoCard
        v-for="(i, idx) of item.images?.posters"
        :key="i.file_path"
        :item="i"
        class="aspect-9/16"
        @click="show(item.images!.posters, idx)"
      />
    </div>
  </div>
</template>
