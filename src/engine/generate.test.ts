import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, settingsFromPreset } from '@/settings/defaults';
import { generateCss } from './generate';

describe('generateCss', () => {
  it('returns no CSS when QuietLayer is disabled', () => {
    expect(generateCss({ ...DEFAULT_SETTINGS, enabled: false })).toBe('');
  });

  it('generates Quiet Light tokens and verified site selectors', () => {
    const css = generateCss(DEFAULT_SETTINGS);

    expect(css).toContain('--ql-bg: #e3e3de');
    expect(css).toContain('--ql-accent: #1a57a7');
    expect(css).toContain('ui-sans-serif');
    expect(css).toContain('#topbar');
    expect(css).toContain('.bga-menu-bar');
    expect(css).toContain('.bga-sub-menu');
    expect(css).toContain('.bga-page-section__content');
    expect(css).toContain('#gametable_box');
    expect(css).toContain('#gametable_box {\n  background-color: transparent !important;');
    expect(css).toContain('#pageheader');
    expect(css).toContain('#game_translation_warning');
    expect(css).toContain('#mainsite_translation_warning');
    expect(css).toContain('.progressbar_valuename');
    expect(css).toContain('.news-full-block');
    expect(css).toContain('.smalltext');
    expect(css).toContain('#logs .log');
    expect(css).toContain('--palette-bga-link: var(--ql-link)');
    expect(css).toContain('.progressbar_valuename a');
    expect(css).toContain('.portlet__content a');
    expect(css).toContain('.language_preference_tip');
    expect(css).toContain('.controlpanelmenu .subtitle');
    expect(css).toContain('#pageheader {\n  background-color: var(--ql-surface) !important;');
    expect(css).toContain('.bgabutton span');
    expect(css).toContain('.playername');
    expect(css).toContain('.pagesection__content');
    expect(css).toContain('.pagesection__title');
    expect(css).toContain('.active_player');
    expect(css).toContain('.bgabutton_blue');
    expect(css).toContain('.bgabutton_red');
    expect(css).toContain('.bgabutton::after');
    expect(css).toContain('.bga-button::after');
    expect(css).toContain('content: none !important');
    expect(css).toContain('.bga-button--gray');
    expect(css).toContain('.bga-button-holder');
    expect(css).toContain('.bgabutton_red:hover');
    expect(css).toContain('.bga-table-list-item__main');
    expect(css).toContain('.bga-table-list-item__players-list');
    expect(css).toContain('.bga-table-list-item {\n  box-sizing: border-box;\n}');
    expect(css).toContain('.bga-player-menu,\nhtml[data-bga-quietlayer="on"]:not(.dark):not([data-theme="dark"]) .bga-table-list-item {\n  line-height: normal;\n}');
    expect(css).not.toContain('.bga-table-list-item {\n  overflow: hidden;\n}');
    expect(css).toContain('.portlet__content');
    expect(css).toContain('.chatwindowlogs');
    expect(css).toContain('.bga-omni-bar_button');
    expect(css).toContain('.bga-omni-bar input::placeholder');
    expect(css).toContain('.bga-omni-bar input[readonly]');
    expect(css).toContain('.bga-dropdown__list');
    expect(css).toContain('.bga-preferences-languages-list__element');
    expect(css).toContain('.bga-player-menu');
    expect(css).toContain('.dijitMenu');
    expect(css).toContain('.bgabutton_disabled');
    expect(css).toContain('.bgabutton_purple');
    expect(css).toContain('.bga-button--teal');
    expect(css).toContain('.text-bga-gray-211');
    expect(css).toContain('.text-gray-400');
    expect(css).toContain('.text-bga-gray-78');
    expect(css).toContain('.chatbarinput_stopnotif');
    expect(css).not.toContain('pointer-events');
    expect(css).not.toContain('display: none');
    expect(css).not.toContain('visibility: hidden');
    expect(css).toContain('.bga-game-item__bordered');
    expect(css).toContain('.bg-bga-gray-211');
    expect(css).toContain('#overall_footer_topbutton');
    expect(css).toContain('--ql-footer-bg: #161616');
    expect(css).toContain('--ql-card-border: 1px solid #bfbfbb');
    expect(css).toContain('--bga-player-panel-background');
    expect(css).toContain('body.game_interface #logs');
    expect(css).toContain('body.game_interface #left-side');
    expect(css).toContain('body.game_interface .player-board');
    expect(css).toContain('.bga-tableview-shell');
    expect(css).toContain('.bga-tableview-topbar');
    expect(css).toContain('#tableinfos');
    expect(css).toContain('.bga-tableview-game-results');
    expect(css).toContain('#connect_status');
    expect(css).not.toContain('.progressbar_reputation');
    expect(css).not.toContain('.bga-table-list-item__background');
    expect(css).not.toContain('.game_image');
    expect(css).not.toContain('#game_play_area');
    expect(css).not.toContain('svelte-');
  });

  it('replaces wood backgrounds on site and table pages without touching game boards', () => {
    const light = generateCss(DEFAULT_SETTINGS);
    const dark = generateCss(settingsFromPreset('quiet-dark'));

    expect(light).toContain(':not(:has(body.game_interface))');
    expect(light).toContain('background-image: none !important');
    expect(dark).toContain('--ql-bg: #101010');
    expect(dark).toContain('background-image: none !important');
  });

  it('generates distinct CSS for Neutral Soft, Focus Compact, and Quiet Dark', () => {
    const soft = generateCss(settingsFromPreset('neutral-soft'));
    const compact = generateCss(settingsFromPreset('focus-compact'));
    const dark = generateCss(settingsFromPreset('quiet-dark'));

    expect(soft).toContain('--ql-bg: #e7dcc8');
    expect(soft).toContain('--ql-surface: #fffaf3');
    expect(soft).toContain('--ql-radius: 14px');
    expect(soft).toContain('--ql-card-border: 1px solid #c8beac');
    expect(compact).toContain('--ql-pad: 8px');
    expect(compact).toContain('--ql-radius: 8px');
    expect(compact).toContain('--ql-card-border: 1px solid #b6b6b6');
    expect(dark).toContain('--ql-bg: #101010');
    expect(dark).toContain('--ql-surface: #2c2c2c');
    expect(dark).toContain('--ql-card-border: 1px solid #646464');
    expect(dark).toContain('--ql-accent: #2f6fbf');
    expect(dark).toContain('--ql-text: #f5f5f3');
    expect(dark).toContain('#ff9b94');
    expect(soft).not.toContain('#ff9b94');
    expect(compact).not.toContain('--ql-card-border: 1px solid #bfbfbb');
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
