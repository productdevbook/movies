<script setup lang="ts">
import ExternalLinks from "~/components/ExternalLinks.vue";
import IconNuxt3 from "~/components/icon/IconNuxt3.vue";
import IconTMDB from "~/components/icon/IconTMDB.vue";
import LanguageSwitcher from "~/components/LanguageSwitcher.vue";
</script>

<template>
  <footer p="y10 x6 sm:y15 sm:x15" flex="~ col gap4">
    <div flex="~ row gap2" items-center my2>
      <img src="/movies-sm.webp" width="25" height="25" alt="Logo">
      <div text-xl>
        Hamur Movies
      </div>
    </div>
    <div flex="~ row gap2" items-center>
      <div op50 text-sm>
        Made with Hamur, ported from
      </div>
      <a href="https://github.com/nuxt/movies" target="_blank" rel="noopener" title="Nuxt Movies">
        <IconNuxt3 h5 />
      </a>
    </div>
    <div flex="~ row gap2" items-center>
      <p text-true-gray:90 text-sm>
        Data provided by&nbsp;
        <a op100 target="_blank" href="https://www.themoviedb.org/" title="The Movie Database" rel="noopener" n-link-text>
          <IconTMDB inline h4 />
        </a>
      </p>
    </div>
    <div flex="~ row gap2" items-center>
      <p text-true-gray:90 text-sm>
        This project uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </div>
    <div flex="~ row wrap" gap4 items-center>
      <ExternalLinks :links="{ github_id: 'nuxt/movies' }" />
      <LanguageSwitcher />
    </div>
  </footer>
</template>
