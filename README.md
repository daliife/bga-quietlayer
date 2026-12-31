# BGA QuietLayer

A cleaner, calmer Board Game Arena.

BGA QuietLayer is an independent, unofficial browser extension that applies a customizable visual layer to [Board Game Arena](https://boardgamearena.com/). It is not affiliated with or endorsed by Board Game Arena.

The extension changes presentation only. It does not automate gameplay, read hidden game information, or interfere with game mechanics.

## Status

The MVP visual layer is in place:

- Enable / disable QuietLayer from the popup
- Quiet Light, Neutral Soft, Focus Compact, and Quiet Dark presets
- Local settings persistence
- A flatter, more modern site chrome: open layouts, quiet surfaces, hairline cards, and a plain footer
- A separate in-game chrome layer for the tableview shell, player panels, and logs
- Empty game-profile registry, ready for later per-game CSS modules

BGA already has native dark mode under the avatar. QuietLayer steps aside when that native dark theme is on. Quiet Dark is an optional QuietLayer theme for light BGA pages. Game boards, cards, tokens, and art stay untouched.

Logged-in home and lobby have been checked with QuietLayer on. Live tableview chrome still needs the current build reloaded in the browser.

## Features

- Enable / disable QuietLayer
- Quiet Light, Neutral Soft, Focus Compact, and Quiet Dark presets
- Local settings
- Modular CSS injection and removal
- Site styling for BGA pages, plus a separate in-game chrome layer that leaves game boards and art untouched
- Architecture for future game-specific profiles

## Architecture

```
src/
  entrypoints/     popup, background, content script
  settings/        typed settings and local storage
  presets/         visual presets
  engine/          CSS generation, injection, removal
  bga/             host matching, game detection, selector registry
  games/           per-game profile registry
  fixtures/        local HTML for selector and injection tests
```

The styling engine is independent from the React popup. Styles are generated from typed settings, injected as one namespaced stylesheet, and removed cleanly when QuietLayer is disabled.

Game-specific CSS can be added later in `src/games/profiles.ts` without changing the injection engine.

## Development

Requirements: Node.js 22+ and pnpm.

```bash
pnpm install
pnpm dev
```

Useful scripts:

```bash
pnpm compile          # TypeScript check
pnpm lint             # ESLint
pnpm test             # unit tests
pnpm build            # Chrome / Brave / Edge production build
pnpm build:firefox    # Firefox production build
pnpm build:all        # both production builds
```

Chrome output: `.output/chrome-mv3`  
Firefox output: `.output/firefox-mv3`

## Load the extension in Brave or Chrome

1. Run `pnpm install` and `pnpm build`.
2. Open `brave://extensions` or `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the `.output/chrome-mv3` folder.
6. Open [https://boardgamearena.com/](https://boardgamearena.com/) and pin QuietLayer from the extensions menu.

If the extension was already loaded, click **Reload** on the QuietLayer card, then refresh the BGA tab.

macOS hides `.output` because the folder name starts with a dot. In the file picker, press **Cmd + Shift + .** or **Cmd + Shift + G** and paste the full path.

Edge uses the same Chrome build: `edge://extensions`.

To iterate with hot reload:

```bash
pnpm dev
```

## Load the extension in Firefox

1. Run `pnpm build:firefox`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on**.
4. Select `.output/firefox-mv3/manifest.json`.

## Manual validation

Use an authenticated Board Game Arena account for the pages that redirect visitors:

1. Logged-in home
2. Lobby and personal table lists
3. A live game table, checking the tableview bar, player panels, and logs inside the game iframe
4. Confirm that boards, cards, tokens, and game art stay unchanged
5. Toggle native BGA dark mode and confirm QuietLayer steps aside

Public pages that can be checked without login: catalog, game panel, news, community, public table lists, and table lobbies.

## Privacy

- Operates only on Board Game Arena hosts
- Requests `storage` plus host access to BGA domains
- Stores preferences locally
- No analytics, tracking, external APIs, or remote code

## License

This project is unofficial. Board Game Arena is a trademark of its respective owners.
