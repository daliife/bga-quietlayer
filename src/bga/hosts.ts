export const BGA_MATCHES = [
  'https://boardgamearena.com/*',
  'https://*.boardgamearena.com/*',
] as const;

export function isBgaHostname(hostname: string): boolean {
  return hostname === 'boardgamearena.com' || hostname.endsWith('.boardgamearena.com');
}

export function isBgaForumHostname(hostname: string): boolean {
  return hostname === 'forum.boardgamearena.com';
}
