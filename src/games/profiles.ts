import type { ResolvedTheme } from '@/engine/resolve';

export interface GameProfile {
  id: string;
  css: (theme: ResolvedTheme) => string;
}

/**
 * Per-game visual adapters live here later.
 * The MVP keeps the registry empty so game boards and art stay untouched.
 */
export const GAME_PROFILES: Record<string, GameProfile> = {};

export function getGameProfile(gameName: string | null): GameProfile | null {
  if (!gameName) {
    return null;
  }

  return GAME_PROFILES[gameName] ?? null;
}

export function generateGameProfileCss(
  gameName: string | null,
  theme: ResolvedTheme,
): string {
  return getGameProfile(gameName)?.css(theme) ?? '';
}
