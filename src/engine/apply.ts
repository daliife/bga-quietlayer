import { detectGameName } from '@/bga/game';
import { isNativeDarkTheme } from '@/bga/theme-state';
import { generateCss } from '@/engine/generate';
import { applyCss, removeCss, setQuietLayerState } from '@/engine/inject';
import { activeSettings } from '@/settings/defaults';
import type { QuietLayerSettings } from '@/settings/types';

export function applySettings(settings: QuietLayerSettings, doc: Document = document): void {
  const root = doc.documentElement;
  const resolved = activeSettings(settings);
  const view = doc.defaultView;

  if (!resolved.enabled) {
    removeCss(doc);
    setQuietLayerState('off', root);
    return;
  }

  if (isNativeDarkTheme(root)) {
    removeCss(doc);
    setQuietLayerState('skipped-dark', root);
    return;
  }

  applyCss(
    generateCss(resolved, {
      gameName: detectGameName(doc, view?.location ?? { href: 'https://boardgamearena.com/' }),
    }),
    doc,
  );
  setQuietLayerState('on', root);
}
