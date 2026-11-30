import { getCurrentInstance, inject } from "vue";
import LANGUAGES from "../constants/languages.ts";

export function formatTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = Math.floor(minutes % 60);
  return `${hours ? `${hours}h ` : ""}${mins}min`;
}

export function numberWithCommas(number: number) {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatLang(iso: string) {
  return LANGUAGES.find((lang) => lang.iso_639_1 === iso)?.english_name ?? iso;
}

export function useSingleton<T>() {
  const key = Symbol("singleton");
  return [
    function provide(v: T) {
      getCurrentInstance()?.appContext.app.provide(key, v);
    },
    function use(fallback?: T) {
      return inject(key, fallback) as T;
    },
  ] as const;
}

const voteFormatter = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 });

export function formatVote(number = 0): string {
  return voteFormatter.format(number);
}

export function starsClip(value = 0) {
  return { "clip-path": `inset(0 ${(10 - value) * 10}% 0 0)` };
}
