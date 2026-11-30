<script setup lang="ts">
import { useI18n } from "@hamur/i18n/vue";
import { Img } from "@hamur/image/vue";
import { computed } from "vue";
import type { Person } from "#shared/types";
import ExternalLinks from "~/components/ExternalLinks.vue";

const props = defineProps<{
  item: Person;
}>();

const { t, d } = useI18n();
const externalIds = computed(() => ({ ...props.item.external_ids, homepage: props.item.homepage }));
</script>

<template>
  <div p4 grid="~ md:cols-[max-content_1fr]" gap-8 items-center ma max-w-300 data-testid="person-details-container">
    <Img
      v-if="item.profile_path"
      :width="400"
      :height="600"
      fit="cover"
      format="webp"
      :src="`/tmdb${item.profile_path}`"
      :alt="item.name"
      block border="4 gray4/10" w-70 md:90 self-start mt-5 mx-auto
      object-cover aspect="3/4"
      data-testid="profile-image"
      preload
    />
    <div p4 gap8>
      <div>
        <h2 text-3xl mb4 data-testid="person-name">
          {{ item.name }}
        </h2>

        <div v-if="item.biography" font-sans ws-pre-wrap op80 leading-relaxed data-testid="biography" v-text="item.biography" />
        <div v-else op50 italic data-testid="no-biography">
          {{ t("(no biography)") }}
        </div>
      </div>

      <div text-sm op80>
        <ul grid="~ cols-[max-content_1fr] gap3" items-center>
          <template v-if="item.known_for_department">
            <div op60 data-testid="known-for-label">
              {{ t("Known for") }}
            </div>
            <div data-testid="known-for">
              {{ item.known_for_department }}
            </div>
          </template>
          <template v-if="item.place_of_birth">
            <div op60 data-testid="place-of-birth-label">
              {{ t("Place of birth") }}
            </div>
            <div data-testid="place-of-birth">
              {{ item.place_of_birth }}
            </div>
          </template>

          <template v-if="item.birthday">
            <div op60 data-testid="birthday-label">
              {{ t("Birthday") }}
            </div>
            <div data-testid="birthday">
              {{ d(new Date(item.birthday)) }}
            </div>
          </template>
        </ul>
      </div>

      <div data-testid="external-links">
        <ExternalLinks :links="externalIds" />
      </div>
    </div>
  </div>
</template>
