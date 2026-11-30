import type { ImageProvider } from "@hamur/image";

export default {
  formats: ["webp", "jpeg", "png", "avif"],
  negotiates: false,
  fits: ["cover", "contain", "fill", "inside", "outside"],
  modifiers: [],
  getImage(src, { modifiers, options }) {
    const { width, height, fit, format, quality } = modifiers;
    const operations: string[] = [];
    if (width && height) operations.push(`s_${width}x${height}`);
    else if (width) operations.push(`w_${width}`);
    if (fit && fit !== "cover") operations.push(`fit_${fit}`);
    if (format) operations.push(`f_${format}`);
    if (quality) operations.push(`q_${quality}`);
    return `${String(options.baseURL)}/${operations.join("&") || "_"}${src}`;
  },
} satisfies ImageProvider;
