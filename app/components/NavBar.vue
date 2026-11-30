<script setup lang="ts">
import { useLink } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";

const { t } = useI18n();

const items = [
  { to: "/", title: "Home", icon: "i-ph-house", activeIcon: "i-ph-house-fill text-primary" },
  { to: "/movie", title: "Movies", icon: "i-ph-film-strip", activeIcon: "i-ph-film-strip-fill text-primary" },
  { to: "/tv", title: "TV Shows", icon: "i-ph-television-simple", activeIcon: "i-ph-television-simple-fill text-primary" },
  { to: "/search", title: "Search", icon: "i-ph-magnifying-glass", activeIcon: "i-ph-magnifying-glass-fill text-primary" },
] as const;

const links = items.map((item) => ({ ...item, link: useLink(item.to) }));
</script>

<template>
  <nav
    class="app-navigation"
    aria-label="Primary"
    flex="~ row lg:col"
    justify-evenly items-center
    py5 lg:px5
    border="t lg:r base"
    bg-black
  >
    <a v-for="item of links" :key="item.to" v-bind="item.link.value.attrs" :title="t(item.title)">
      <div text-2xl :class="item.link.value.active ? item.activeIcon : item.icon" />
    </a>
  </nav>
</template>

<style scoped>
@media (max-width: 1023.9px) {
  .app-navigation {
    padding-right: max(1.25rem, env(safe-area-inset-right, 0px));
    padding-bottom: max(1.25rem, env(safe-area-inset-bottom, 0px));
    padding-left: max(1.25rem, env(safe-area-inset-left, 0px));
  }
}
</style>
