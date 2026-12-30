import { describe, expect, it } from 'vitest';
import { resolveTheme } from '@/engine/resolve';
import { DEFAULT_SETTINGS } from '@/settings/defaults';
import { GAME_PROFILES, generateGameProfileCss, getGameProfile } from './profiles';

describe('game profiles', () => {
  it('keeps the MVP registry empty', () => {
    expect(GAME_PROFILES).toEqual({});
    expect(getGameProfile('wingspan')).toBeNull();
    expect(generateGameProfileCss('wingspan', resolveTheme(DEFAULT_SETTINGS))).toBe('');
  });
});
