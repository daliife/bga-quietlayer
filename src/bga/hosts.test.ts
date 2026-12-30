import { describe, expect, it } from 'vitest';
import { isBgaForumHostname, isBgaHostname } from './hosts';

describe('BGA host detection', () => {
  it('accepts Board Game Arena hosts', () => {
    expect(isBgaHostname('boardgamearena.com')).toBe(true);
    expect(isBgaHostname('en.boardgamearena.com')).toBe(true);
  });

  it('rejects unrelated hosts and identifies the forum', () => {
    expect(isBgaHostname('example.com')).toBe(false);
    expect(isBgaForumHostname('forum.boardgamearena.com')).toBe(true);
    expect(isBgaForumHostname('en.boardgamearena.com')).toBe(false);
  });
});
