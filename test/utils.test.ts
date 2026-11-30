import { describe, expect, test } from "bun:test";
import { createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";
import LANGUAGES from "../app/constants/languages.ts";
import { formatLang, formatTime, formatVote, numberWithCommas, starsClip, useSingleton } from "../app/composables/utils.ts";

describe("formatTime", () => {
  test("formats minutes into hours and minutes", () => {
    expect(formatTime(125)).toBe("2h 5min");
    expect(formatTime(45)).toBe("45min");
    expect(formatTime(0)).toBe("0min");
  });
});

describe("numberWithCommas", () => {
  test("groups thousands with commas", () => {
    expect(numberWithCommas(1000)).toBe("1,000");
    expect(numberWithCommas(1234567)).toBe("1,234,567");
    expect(numberWithCommas(999)).toBe("999");
  });
});

describe("formatLang", () => {
  test("returns the English name of a known language", () => {
    expect(formatLang("en")).toBe(LANGUAGES.find((lang) => lang.iso_639_1 === "en")!.english_name);
  });

  test("returns No Language for xx", () => {
    expect(formatLang("xx")).toBe("No Language");
  });

  test("returns the code itself when the language is unknown", () => {
    expect(formatLang("John Doe")).toBe("John Doe");
  });
});

describe("formatVote", () => {
  test("formats votes compactly", () => {
    expect(formatVote(1234)).toMatch(/^1\.2k$/i);
    expect(formatVote(56789)).toMatch(/^56\.8k$/i);
    expect(formatVote(7.3)).toBe("7.3");
    expect(formatVote(0)).toBe("0");
    expect(formatVote(undefined)).toBe("0");
  });
});

describe("starsClip", () => {
  test("clips the filled stars by the rating out of ten", () => {
    expect(starsClip()).toEqual({ "clip-path": "inset(0 100% 0 0)" });
    expect(starsClip(5)).toEqual({ "clip-path": "inset(0 50% 0 0)" });
    expect(starsClip(10)).toEqual({ "clip-path": "inset(0 0% 0 0)" });
  });
});

describe("useSingleton", () => {
  test("a value provided in one component is used by a later one", async () => {
    const [provide, use] = useSingleton<() => string>();
    const value = () => "provided";
    let used: (() => string) | undefined;
    const Provider = defineComponent({ setup: () => (provide(value), () => h("div")) });
    const Consumer = defineComponent({ setup: () => ((used = use()), () => h("div")) });
    await renderToString(createSSRApp({ render: () => [h(Provider), h(Consumer)] }));
    expect(used).toBe(value);
  });

  test("uses the fallback when nothing was provided", async () => {
    const [, use] = useSingleton<string>();
    let used: string | undefined;
    const Consumer = defineComponent({ setup: () => ((used = use("fallback value")), () => h("div")) });
    await renderToString(createSSRApp({ render: () => h(Consumer) }));
    expect(used).toBe("fallback value");
  });
});
