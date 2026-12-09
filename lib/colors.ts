import { THEMES } from "./themes.ts";
import type { ThemeMode } from "./schema.ts";

/**
 * Returns a deterministic color for a given subject name within a chosen theme.
 */
export function getSubjectColor(
  subject: string,
  theme: ThemeMode,
  subjectIndex?: number,
): string {
  const palette = THEMES[theme].subjectColors;
  if (subjectIndex !== undefined && subjectIndex >= 0) {
    return palette[subjectIndex % palette.length];
  }

  // Hash string to index
  let hash = 0;
  for (let i = 0; i < subject.length; i++) {
    hash = (hash << 5) - hash + subject.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % palette.length;
  return palette[index];
}

/** Preserve the hue while ensuring white event labels have 4.5:1 contrast. */
export function readableCardColor(hexColor: string): string {
  const raw = hexColor.replace("#", "");
  const hex =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  if (!/^[0-9a-f]{6}$/i.test(hex)) return "#334155";
  let rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const linear = (n: number) =>
    n / 255 <= 0.04045 ? n / 255 / 12.92 : ((n / 255 + 0.055) / 1.055) ** 2.4;
  while (
    1.05 /
      (0.2126 * linear(rgb[0]) +
        0.7152 * linear(rgb[1]) +
        0.0722 * linear(rgb[2]) +
        0.05) <
    4.5
  ) {
    rgb = rgb.map((n) => Math.floor(n * 0.95));
  }
  return "#" + rgb.map((n) => n.toString(16).padStart(2, "0")).join("");
}
