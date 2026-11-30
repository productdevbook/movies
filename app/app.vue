<script setup lang="ts">
import { Outlet, useHead } from "@hamur/adapter-vue";
import { useLocale } from "@hamur/i18n/vue";
import IframeModal from "~/components/IframeModal.vue";
import NavBar from "~/components/NavBar.vue";
import PhotoModal from "~/components/photo/Modal.vue";

const locale = useLocale();

useHead({
  title: "Hamur Movies",
  titleTemplate: (title?: string) => (title && title !== "Hamur Movies" ? `${title} · Hamur Movies` : "Hamur Movies"),
});
</script>

<template>
  <div class="app-shell" w-full font-sans grid="~ lt-lg:rows-[minmax(0,1fr)_auto] lg:cols-[max-content_1fr]" of-hidden>
    <IframeModal />
    <PhotoModal />
    <div id="app-scroller" data-hamur-scroll-restore="app-scroller" min-h-0 of-x-hidden of-y-auto relative>
      <Outlet :key="locale.code" />
    </div>
    <NavBar lg:order-first />
  </div>
</template>

<style>
.app-shell {
  height: 100vh;
  height: 100svh;
  height: 100dvh;
}
</style>
