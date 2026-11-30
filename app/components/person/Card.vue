<script setup lang="ts">
import { Link } from "@hamur/adapter-vue";
import { Img } from "@hamur/image/vue";
import type { Person } from "#shared/types";

defineProps<{
  item: Person;
}>();
</script>

<template>
  <Link :to="`/person/${item.id}`" data-testid="person-link">
    <div block bg-gray4:10 p1 class="aspect-10/16" data-testid="person-container">
      <Img v-if="item.profile_path" :width="500" :height="800" fit="cover" format="webp" :src="`/tmdb${item.profile_path}`" :alt="item.name" w-full h-full object-cover data-testid="person-image" />
      <div v-else h-full grid place-items-center op10 data-testid="person-placeholder">
        <div i-ph:user text-4xl />
      </div>
    </div>
    <div mt-2 data-testid="person-name">
      {{ item.name }}
    </div>
    <div op50 data-testid="person-character">
      {{ item.character || item.known_for_department }}
    </div>
  </Link>
</template>
