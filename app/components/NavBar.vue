<script setup lang="ts">
import { Link } from "@hamur/adapter-vue";
import { useI18n } from "@hamur/i18n/vue";

const { t } = useI18n();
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
    <Link v-slot="{ attrs, active }" to="/" custom>
      <a v-bind="attrs" :title="t('Home')">
        <div text-2xl :class="active ? 'i-ph-house-fill text-primary' : 'i-ph-house'" />
      </a>
    </Link>
    <Link v-slot="{ attrs, active }" to="/movie" custom>
      <a v-bind="attrs" :title="t('Movies')">
        <div text-2xl :class="active ? 'i-ph-film-strip-fill text-primary' : 'i-ph-film-strip'" />
      </a>
    </Link>
    <Link v-slot="{ attrs, active }" to="/tv" custom>
      <a v-bind="attrs" :title="t('TV Shows')">
        <div text-2xl :class="active ? 'i-ph-television-simple-fill text-primary' : 'i-ph-television-simple'" />
      </a>
    </Link>
    <Link v-slot="{ attrs, active }" to="/search" custom>
      <a v-bind="attrs" :title="t('Search')">
        <div text-2xl :class="active ? 'i-ph-magnifying-glass-fill text-primary' : 'i-ph-magnifying-glass'" />
      </a>
    </Link>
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
