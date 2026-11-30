<script setup lang="ts">
import { clearError, useError } from "@hamur/adapter-vue";
import { computed } from "vue";

const error = useError();
const is404 = computed(() => error.value?.status === 404 || String(error.value?.message ?? "").includes("404"));
const isDev = import.meta.dev;

function handleError() {
  return clearError({ redirect: "/" });
}
</script>

<template>
  <div flex="~ col" h-screen text-center items-center justify-center gap4>
    <div text-3xl>
      {{ is404 ? "This page could not be found" : "An error occurred" }}
    </div>
    <div text-xl op50>
      Looks like you've followed a broken link or entered a URL that doesn't exist on this site.
    </div>
    <pre v-if="isDev">{{ error }}</pre>
    <button n-link border px4 py1 rounded @click="handleError">
      Go Back
    </button>
  </div>
</template>
