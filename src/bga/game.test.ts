import { describe, expect, it } from 'vitest';
import { detectGameName, isGameInterface } from './game';

describe('game detection', () => {
  it('reads the game name from the query string', () => {
    document.body.className = '';
    document.body.innerHTML = '';

    expect(
      detectGameName(document, { href: 'https://boardgamearena.com/gamepanel?game=wingspan' }),
    ).toBe('wingspan');
  });

  it('reads the game name from a tableview iframe path', () => {
    document.body.className = 'game_interface';
    document.body.innerHTML = '';

    expect(
      detectGameName(document, { href: 'https://boardgamearena.com/10/perch?table=968069788' }),
    ).toBe('perch');
  });

  it('reads the game name from the table module class', () => {
    document.body.innerHTML = '<div id="table-module" class="newbgastyle tablewithgame_terraformingmars"></div>';

    expect(
      detectGameName(document, { href: 'https://boardgamearena.com/table?table=1' }),
    ).toBe('terraformingmars');
  });

  it('detects the in-game body flag', () => {
    document.body.className = 'game_interface';
    expect(isGameInterface(document)).toBe(true);

    document.body.className = 'desktop_version';
    expect(isGameInterface(document)).toBe(false);
  });
});
