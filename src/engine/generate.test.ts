import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, settingsFromPreset } from '@/settings/defaults';
import { generateCss } from './generate';

describe('generateCss', () => {
  it('returns no CSS when QuietLayer is disabled', () => {
    expect(generateCss({ ...DEFAULT_SETTINGS, enabled: false })).toBe('');
  });

  it('generates Quiet Light tokens and verified site selectors', () => {
    const css = generateCss(DEFAULT_SETTINGS);

    expect(css).toContain('--ql-bg: #f3f3f1');
    expect(css).toContain('--ql-accent: #1a57a7');
    expect(css).toContain('#topbar');
    expect(css).toContain('.bga-menu-bar');
    expect(css).toContain('.bga-sub-menu');
    expect(css).toContain('.bga-page-section__content');
    expect(css).toContain('#gametable_box');
    expect(css).toContain('#pageheader');
    expect(css).toContain('.pagesection__content');
    expect(css).toContain('.pagesection__title');
    expect(css).toContain('.active_player');
    expect(css).toContain('.bgabutton_blue');
    expect(css).toContain('.bga-table-list-item__main');
    expect(css).toContain('.portlet__content');
    expect(css).toContain('.chatwindowlogs');
    expect(css).toContain('--bga-player-panel-background');
    expect(css).toContain('body.game_interface #logs');
    expect(css).not.toContain('.bgabutton_red');
    expect(css).not.toContain('.progressbar_reputation');
    expect(css).not.toContain('.bga-filter-tag');
    expect(css).not.toContain('.bga-table-list-item__background');
    expect(css).not.toContain('.game_image');
    expect(css).not.toContain('#game_play_area');
    expect(css).not.toContain('svelte-');
  });

  it('keeps table wood backgrounds in light presets and replaces them in Quiet Dark', () => {
    const light = generateCss(DEFAULT_SETTINGS);
    const dark = generateCss(settingsFromPreset('quiet-dark'));

    expect(light).toContain(':not(:has(#gametable_box))');
    expect(dark).toContain('--ql-bg: #171717');
    expect(dark).toContain(':has(#gametable_box)');
    expect(dark).toContain('background-image: none !important');
  });

  it('generates distinct CSS for Neutral Soft, Focus Compact, and Quiet Dark', () => {
    const soft = generateCss(settingsFromPreset('neutral-soft'));
    const compact = generateCss(settingsFromPreset('focus-compact'));
    const dark = generateCss(settingsFromPreset('quiet-dark'));

    expect(soft).toContain('--ql-bg: #f3eee6');
    expect(compact).toContain('--ql-pad: 8px');
    expect(dark).toContain('--ql-accent: #4d8fd6');
    expect(dark).toContain('--ql-text: #ececec');
  });

  it('applies user overrides without changing the selected preset id', () => {
    const css = generateCss({
      ...DEFAULT_SETTINGS,
      background: '#dde3ea',
      fontFamily: 'serif',
      removeShadows: false,
      borderStyle: 'none',
    });

    expect(css).toContain('--ql-bg: #dde3ea');
    expect(css).toContain('ui-serif');
    expect(css).toContain('--ql-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)');
    expect(css).toContain('--ql-border-width: 0px');
  });
});
