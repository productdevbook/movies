import presetAttributify from "@unocss/preset-attributify";
import presetIcons from "@unocss/preset-icons";
import presetTypography from "@unocss/preset-typography";
import presetWind3 from "@unocss/preset-wind3";
import type { UserConfig } from "@unocss/core";

export default {
  content: { filesystem: ["app/**/*.{vue,ts}"] },
  shortcuts: [
    ["n-link", "op50 hover:(op100 text-primary)"],
    ["n-link-text", "n-link underline"],
    ["n-tab", "text-xl tracking-wide uppercase p3 border-b-2 border-transparent op60"],
    ["n-tab-active", "border-current op100"],
    ["border-base", "border-gray-400/20"],
  ],
  theme: {
    colors: {
      primary: "#40c1ad",
    },
    fontFamily: {
      sans: "'DM Sans', ui-sans-serif, system-ui, sans-serif",
      serif: "'DM Serif Display', ui-serif, Georgia, serif",
      mono: "'DM Mono', ui-monospace, monospace",
    },
  },
  presets: [presetWind3(), presetAttributify(), presetIcons({ scale: 1.2 }), presetTypography()],
} satisfies UserConfig;
