<script lang="ts">
import type { PageMeta } from "hamur/app";

export const meta = {
  key: (route) => route.fullPath,
} satisfies PageMeta;
</script>

<script setup lang="ts">
import { useData } from "@hamur/adapter-vue";
import PersonDetails from "#app/components/person/Details.vue";
import TheFooter from "#app/components/TheFooter.vue";
import type { Route } from "./+types/[id]";

const data = useData<Route.Name>();
</script>

<template>
  <div>
    <PersonDetails :item="data.person" />
    <TheFooter />
  </div>
</template>
