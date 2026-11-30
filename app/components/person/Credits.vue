<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import type { Person } from "#shared/types";
import PersonCreditsList from "~/components/person/CreditsList.vue";

defineProps<{
  item: Person;
}>();

const { t } = useI18n();
</script>

<template>
  <div flex="~ col" px16 gap5 data-testid="person-credits-container">
    <PersonCreditsList
      v-if="item.combined_credits?.cast?.length"
      :title="t('Acting Credits')"
      :items="item.combined_credits.cast"
      data-testid="acting-credits-list"
    />
    <PersonCreditsList
      v-if="item.combined_credits?.crew?.length"
      :title="t('Production Credits')"
      :items="item.combined_credits.crew"
      data-testid="production-credits-list"
    />
  </div>
</template>
