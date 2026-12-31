import { isBgaForumHostname, isBgaHostname } from '@/bga/hosts';
import { applySettings } from '@/engine/apply';
import { readSettings, watchSettings } from '@/settings/storage';

export default defineContentScript({
  matches: ['https://boardgamearena.com/*', 'https://*.boardgamearena.com/*'],
  allFrames: true,
  runAt: 'document_start',
  async main(ctx) {
    const { hostname } = window.location;

    if (!isBgaHostname(hostname) || isBgaForumHostname(hostname)) {
      return;
    }

    let current = await readSettings();
    applySettings(current);

    const unwatch = watchSettings((settings) => {
      current = settings;
      applySettings(current);
    });

    const observer = new MutationObserver(() => {
      applySettings(current);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const watchBody = () => {
      if (!document.body) {
        return false;
      }

      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class'],
      });
      applySettings(current);
      return true;
    };

    let bodyWatcher: MutationObserver | null = null;
    if (!watchBody()) {
      bodyWatcher = new MutationObserver(() => {
        if (watchBody()) {
          bodyWatcher?.disconnect();
          bodyWatcher = null;
        }
      });
      bodyWatcher.observe(document.documentElement, { childList: true });
    }

    ctx.onInvalidated(() => {
      unwatch();
      observer.disconnect();
      bodyWatcher?.disconnect();
    });
  },
});
