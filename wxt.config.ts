import { defineConfig } from 'wxt';

const BGA_HOSTS = ['https://boardgamearena.com/*', 'https://*.boardgamearena.com/*'];

export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  manifest: ({ browser }) => ({
    default_locale: 'en',
    name: '__MSG_extName__',
    short_name: 'QuietLayer',
    description: '__MSG_extDescription__',
    permissions: ['storage'],
    host_permissions: BGA_HOSTS,
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'bga-quietlayer@dgm',
              strict_min_version: '128.0',
              data_collection_permissions: {
                required: ['none'],
              },
            },
          },
        }
      : {}),
  }),
});
