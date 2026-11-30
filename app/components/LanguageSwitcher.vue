<script setup lang="ts">
import { useApp } from "@hamur/adapter-vue";
import type { HamurLocale } from "@hamur/i18n";
import { useI18n } from "@hamur/i18n/vue";

const app = useApp();
const { t, locale } = useI18n();

async function updateLocale(event: Event) {
  await app.i18n.setLocale((event.currentTarget as HTMLSelectElement).value as HamurLocale);
}
</script>

<template>
  <div flex="~ row wrap" gap2 items-center mt-5 max-w-full>
    <label for="langSwitcher">{{ t("Language") }}:</label>
    <select id="langSwitcher" :value="locale.code" max-w-full rounded-md text-sm p-1 @change="updateLocale">
      <option v-for="loc in locale.locales" :key="loc.code" :value="loc.code" p-1>
        {{ loc.name }}
      </option>
    </select>
  </div>
</template>
