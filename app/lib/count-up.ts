/** A display value split around its number, e.g. "6M+" → { prefix: "", target: 6, decimals: 0, suffix: "M+" }. */
export interface CountUpParts {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

/** Splits a value such as "5+", "6M+" or "$1.5k" around its first number. Returns null when there is none. */
export function splitNumber(value: string): CountUpParts | null {
  const match = /^(\D*?)(\d+(?:\.(\d+))?)(.*)$/s.exec(value);
  if (!match) return null;
  const [, prefix, number, fraction = "", suffix] = match;
  return { prefix, target: Number(number), decimals: fraction.length, suffix };
}

/** Ease-out cubic: fast at first, settling at the end. */
export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/** The text to show at `progress` (0–1) of the count, e.g. frameText(parts of "6M+", 0.5) → "3M+". */
export function frameText(parts: CountUpParts, progress: number): string {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const current = parts.target * easeOutCubic(clamped);
  return `${parts.prefix}${current.toFixed(parts.decimals)}${parts.suffix}`;
}
