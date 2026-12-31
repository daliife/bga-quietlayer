import { beforeEach, describe, expect, it } from 'vitest';
import { QUIETLAYER_ATTR } from '@/bga/theme-state';
import { DEFAULT_SETTINGS } from '@/settings/defaults';
import { applySettings } from './apply';
import { getStyleElement } from './inject';

describe('applySettings', () => {
  beforeEach(() => {
    document.documentElement.className = 'bga-white-background';
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.innerHTML = '<head></head><body id="ebd-body"></body>';
  });

  it('applies Quiet Light on a supported light page', () => {
    applySettings(DEFAULT_SETTINGS);

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('on');
    expect(getStyleElement()?.textContent).toContain('--ql-bg');
  });

  it('removes styles when disabled', () => {
    applySettings(DEFAULT_SETTINGS);
    applySettings({ ...DEFAULT_SETTINGS, enabled: false });

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('off');
    expect(getStyleElement()).toBeNull();
  });

  it('applies Quiet Dark on a light BGA page', () => {
    applySettings({
      ...DEFAULT_SETTINGS,
      presetId: 'quiet-dark',
    });

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('on');
    expect(getStyleElement()?.textContent).toContain('--ql-bg: #101010');
  });

  it('applies table chrome without requiring a live game board', () => {
    document.body.innerHTML = `
      <div id="table-module" class="tablewithgame_wingspan">
        <div id="gametable_box"></div>
      </div>
    `;

    applySettings(DEFAULT_SETTINGS);

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('on');
    expect(getStyleElement()?.textContent).toContain('#gametable_box');
    expect(getStyleElement()?.textContent).not.toContain('.game_image');
  });

  it('applies tableview chrome without touching the game iframe board', () => {
    document.documentElement.className = 'bga-tableview-page';
    document.body.innerHTML = `
      <div class="bga-tableview-shell">
        <div class="bga-tableview-topbar"></div>
        <div class="bga-tableview-frame">
          <iframe title="game"></iframe>
        </div>
      </div>
    `;

    applySettings(DEFAULT_SETTINGS);

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('on');
    expect(getStyleElement()?.textContent).toContain('.bga-tableview-shell');
    expect(getStyleElement()?.textContent).toContain('.bga-tableview-topbar');
    expect(getStyleElement()?.textContent).not.toContain('#game_play_area');
  });

  it('does not override native BGA dark mode', () => {
    document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-theme', 'dark');

    applySettings(DEFAULT_SETTINGS);

    expect(document.documentElement.getAttribute(QUIETLAYER_ATTR)).toBe('skipped-dark');
    expect(getStyleElement()).toBeNull();
  });
});
