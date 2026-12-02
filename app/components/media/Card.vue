<script setup lang="ts">
import { Link } from "@hamur/adapter-vue";
import { Img } from "@hamur/image/vue";
import type { Media, MediaType } from "#app/types";
import type { QueryItem } from "#app/constants/lists";
import StarsRate from "#app/components/StarsRate.vue";
import { formatVote } from "#app/composables/utils";

defineProps<{
  type: MediaType;
  item: Media;
  query?: QueryItem;
  priority?: boolean;
}>();
</script>

<template>
  <Link :to="`/${item.media_type || type}/${item.id}`" pb2>
    <div
      block bg-gray4:10 p1 class="aspect-10/16"
      transition duration-100
      hover="scale-105 z10"
    >
      <Img
        v-if="item.poster_path"
        :width="400"
        :height="600"
        sizes="160px md:240px"
        fit="cover"
        format="webp"
        :src="`/tmdb${item.poster_path}`"
        :alt="item.title || item.name"
        :loading="priority ? 'eager' : 'lazy'"
        w-full h-full object-cover
      />
      <div v-else h-full op10 flex>
        <div i-ph:question ma text-4xl />
      </div>
    </div>
    <div mt-2>
      {{ item.title || item.name }}
    </div>
    <div flex text-sm gap-2 items-center>
      <StarsRate w-20 :value="item.vote_average" />
      <div op60>
        {{ formatVote(item.vote_average) }}
      </div>
    </div>
  </Link>
</template>
