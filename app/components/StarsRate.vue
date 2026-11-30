<script setup lang="ts">
import { computed } from "vue";
import { starsClip } from "~/composables/utils";

const props = withDefaults(defineProps<{ value?: number }>(), { value: 0 });

const style = computed(() => starsClip(props.value));
</script>

<template>
  <div relative aspect="11/2" filter-hue-rotate-320deg>
    <img src="/stars.webp" absolute inset-0 aria-hidden="true">
    <img src="/stars-filled.webp" absolute inset-0 aria-hidden="true" :style="style">
  </div>
</template>
