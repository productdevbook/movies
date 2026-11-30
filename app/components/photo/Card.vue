<script setup lang="ts">
import { Img } from "@hamur/image/vue";
import type { Image } from "#shared/types";

defineProps<{
  item: Image;
}>();
</script>

<template>
  <button
    text-left block
    bg-gray4:10 transition
    duration-100 relative hover="scale-102 z10"
    title="View photo"
    data-testid="photo-button"
  >
    <Img
      :width="400"
      :height="600"
      fit="cover"
      format="webp"
      :src="`/tmdb${item.file_path}`"
      alt="Photo"
      w-full h-full object-cover
      data-testid="photo-image"
    />
  </button>
</template>
