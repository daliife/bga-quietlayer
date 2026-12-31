export function normalizeHex(value: string): string {
  return value.toLowerCase();
}

export function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHex(hex).slice(1);
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (channel: number) =>
    Math.max(0, Math.min(255, Math.round(channel)))
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function mixHex(from: string, to: string, amount: number): string {
  const start = hexToRgb(from);
  const end = hexToRgb(to);
  const t = Math.max(0, Math.min(1, amount));

  return rgbToHex(
    start[0] + (end[0] - start[0]) * t,
    start[1] + (end[1] - start[1]) * t,
    start[2] + (end[2] - start[2]) * t,
  );
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(foreground: string, background: string): number {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

export function contrastText(background: string): string {
  const light = '#f7f7f5';
  const dark = '#1a1a1a';
  return contrastRatio(light, background) >= contrastRatio(dark, background) ? light : dark;
}

export function readableMuted(
  text: string,
  bg: string,
  surface: string,
  start = 0.38,
  minRatio = 4.5,
): string {
  for (let amount = start; amount >= 0; amount -= 0.02) {
    const mixed = mixHex(text, bg, amount);
    if (contrastRatio(mixed, bg) >= minRatio && contrastRatio(mixed, surface) >= minRatio) {
      return mixed;
    }
  }

  return normalizeHex(text);
}

export function readableControlBorder(surface: string, text: string, start = 0.28): string {
  for (let amount = start; amount <= 1; amount += 0.02) {
    const mixed = mixHex(surface, text, amount);
    if (contrastRatio(mixed, surface) >= 3) {
      return mixed;
    }
  }

  return normalizeHex(text);
}
