<script setup lang="ts">
import { Img } from "@hamur/image/vue";
import type { Video } from "#shared/types";
import { getVideoLink, useIframeModal } from "~/composables/item";

const props = defineProps<{
  item: Video;
}>();

const showModal = useIframeModal();
function play() {
  const link = getVideoLink(props.item);
  if (link) showModal(link);
}
</script>

<template>
  <button pb2 text-left data-testid="play-button" @click="play()">
    <div
      block bg-gray4:10 p1 flex
      class="aspect-16/9"
      transition duration-100 relative
      hover="scale-102 z10"
      data-testid="video-thumbnail"
    >
      <Img
        :src="`/youtube/vi/${item.key}/maxresdefault.jpg`"
        :width="400"
        :height="600"
        fit="cover"
        format="webp"
        :alt="item.name"
        w-full h-full object-cover
        data-testid="video-image"
      />
      <div flex w-full h-full absolute inset-0 op20 hover:op100 transition>
        <div i-ph-play ma text-3xl data-testid="play-icon" />
      </div>
    </div>
    <div mt-2 data-testid="video-name">
      {{ item.name }}
    </div>
    <div op60 text-sm data-testid="video-type">
      {{ item.type }}
    </div>
  </button>
</template>
