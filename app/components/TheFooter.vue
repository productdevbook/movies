<script setup lang="ts">
import IconTMDB from "#app/components/icon/IconTMDB.vue";
import LanguageSwitcher from "#app/components/LanguageSwitcher.vue";
</script>

<template>
  <footer p="y10 x6 sm:y15 sm:x15" flex="~ col gap4">
    <div flex="~ row gap2" items-center my2>
      <img src="/hamur.svg" width="25" height="25" alt="Hamur">
      <div text-xl>
        Hamur Movies
      </div>
    </div>
    <div flex="~ row gap2" items-center>
      <div op50 text-sm>
        Made with
      </div>
      <a href="https://hamur.dev" target="_blank" rel="noopener" title="Hamur" flex="~ row gap1" items-center>
        <img src="/hamur.svg" width="20" height="20" alt="">
        <span font-semibold>hamur</span>
      </a>
      <div op50 text-sm>
        , ported from
      </div>
      <a href="https://github.com/nuxt/movies" target="_blank" rel="noopener" title="Nuxt Movies" text-sm underline>
        Nuxt Movies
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
    <div flex="~ row wrap" gap5 items-center text-sm>
      <a href="https://hamur.dev" target="_blank" rel="noopener" title="Hamur" flex="~ row gap2" items-center n-link>
        <img src="/hamur.svg" width="18" height="18" alt="">
        <span>hamur.dev</span>
      </a>
      <a href="https://github.com/productdevbook/movies" target="_blank" rel="noopener" title="Source on GitHub" flex="~ row gap2" items-center n-link>
        <div i-simple-icons:github />
        <span>GitHub</span>
      </a>
      <a href="https://discord.hamur.dev" target="_blank" rel="noopener" title="Hamur on Discord" flex="~ row gap2" items-center n-link>
        <div i-simple-icons:discord /><span>Discord</span></a>
      <LanguageSwitcher />
    </div>
  </footer>
</template>
