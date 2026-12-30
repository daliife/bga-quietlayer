import { SELECTORS } from '@/bga/selectors';
import { generateGameProfileCss } from '@/games/profiles';
import { resolveTheme } from '@/engine/resolve';
import type { QuietLayerSettings } from '@/settings/types';

const ROOT = `html[data-bga-quietlayer="on"]:not(.dark):not([data-theme="dark"])`;
const TABLE = `${ROOT}:has(${SELECTORS.gametableBox.value})`;
const SITE = `${ROOT}:not(:has(${SELECTORS.gametableBox.value}))`;
const GAME = `${ROOT} ${SELECTORS.gameInterface.value}`;

export interface GenerateCssContext {
  gameName?: string | null;
}

export function generateCss(
  settings: QuietLayerSettings,
  context: GenerateCssContext = {},
): string {
  if (!settings.enabled) {
    return '';
  }

  const theme = resolveTheme(settings);
  const fontRule = theme.applyFont
    ? `
  font-family: var(--ql-font);
  font-size: var(--ql-font-size);
  line-height: var(--ql-line-height);`
    : '';
  const tableBackground = theme.isDark
    ? `
${TABLE},
${TABLE} body {
  background: var(--ql-bg) !important;
  background-image: none !important;
}`
    : '';
  const profileCss = generateGameProfileCss(context.gameName ?? null, theme);

  return `
${ROOT} {
  --ql-bg: ${theme.bg};
  --ql-surface: ${theme.surface};
  --ql-surface-muted: ${theme.surfaceMuted};
  --ql-text: ${theme.text};
  --ql-muted: ${theme.muted};
  --ql-border: ${theme.border};
  --ql-border-width: ${theme.borderWidth};
  --ql-accent: ${theme.accent};
  --ql-accent-hover: ${theme.accentHover};
  --ql-accent-text: ${theme.accentText};
  --ql-link: ${theme.link};
  --ql-radius: ${theme.radius};
  --ql-shadow: ${theme.shadow};
  --ql-font: ${theme.font};
  --ql-font-size: ${theme.fontSize};
  --ql-line-height: ${theme.lineHeight};
  --ql-pad: ${theme.pad};
  --ql-gap: ${theme.gap};
  --ql-footer-bg: ${theme.footerBg};
  --ql-footer-text: ${theme.footerText};
  --palette-bga-main-bgcolor: var(--ql-bg);
  --palette-bga-whitebg: var(--ql-surface);
  --palette-bga-gray-244: var(--ql-bg);
  --palette-bga-gray-233: var(--ql-surface-muted);
  --palette-bga-gray-211: var(--ql-border);
  --bga-button-primary: var(--ql-accent);
  --bga-button-primary-hover: var(--ql-accent-hover);
  --bga-button-primary-active: var(--ql-accent-hover);
  --bga-player-panel-background: var(--ql-surface);
  color: var(--ql-text);
}

${SITE} {
  background: var(--ql-bg) !important;
}

${SITE} body:not(.game_interface) {
  background: var(--ql-bg) !important;
  color: var(--ql-text);${fontRule}
}

${SITE} ${SELECTORS.pageContent.value},
${SITE} ${SELECTORS.mainContent.value} {
  background: var(--ql-bg) !important;
}
${tableBackground}

${ROOT} body:not(.game_interface) {
  color: var(--ql-text);${fontRule}
}

${ROOT} ${SELECTORS.topbar.value},
${ROOT} ${SELECTORS.menuBar.value},
${ROOT} ${SELECTORS.menuSubbar.value},
${ROOT} ${SELECTORS.subMenu.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  box-shadow: var(--ql-shadow) !important;
  border-bottom: var(--ql-border-width) solid var(--ql-border);
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.subMenuItem.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.subMenuItemActive.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.bgaLink.value} {
  color: var(--ql-link) !important;
}

${ROOT} ${SELECTORS.omniForm.value} {
  background: var(--ql-surface-muted) !important;
  border: var(--ql-border-width) solid var(--ql-border) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.langRedirection.value} {
  background: var(--ql-surface) !important;
  border: var(--ql-border-width) solid var(--ql-border) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: var(--ql-shadow) !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.gameBrowserPanel.value},
${ROOT} ${SELECTORS.pageSectionContent.value},
${ROOT} ${SELECTORS.pageSectionLegacyContent.value},
${ROOT} ${SELECTORS.portletContent.value},
${ROOT} ${SELECTORS.controlPanelMenu.value},
${ROOT} ${SELECTORS.roundedbox.value},
${ROOT} ${SELECTORS.blockPanel.value},
${ROOT} ${SELECTORS.whiteblock.value},
${ROOT} ${SELECTORS.activePlayer.value},
${ROOT} ${SELECTORS.gametableBox.value},
${ROOT} ${SELECTORS.pageheader.value},
${ROOT} ${SELECTORS.gamesetupPanel.value},
${ROOT} ${SELECTORS.tableListItemMain.value},
${ROOT} ${SELECTORS.chatWindowLogs.value} {
  background-color: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-border-width) solid var(--ql-border);
  border-radius: var(--ql-radius);
  box-shadow: var(--ql-shadow) !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.pageSectionContent.value},
${ROOT} ${SELECTORS.pageSectionLegacyContent.value},
${ROOT} ${SELECTORS.portletContent.value} {
  padding: var(--ql-pad);
}

${ROOT} ${SELECTORS.pageSectionTitle.value},
${ROOT} ${SELECTORS.pageSectionLegacyTitle.value},
${ROOT} ${SELECTORS.portletTitle.value},
${ROOT} ${SELECTORS.gameInfoLabel.value},
${ROOT} ${SELECTORS.gameoptionDescription.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.pageSectionShadow.value},
${ROOT} ${SELECTORS.shadowMedium.value},
${ROOT} ${SELECTORS.shadowStrong.value},
${ROOT} ${SELECTORS.hoverShadow.value},
${ROOT} ${SELECTORS.modalShadow.value} {
  box-shadow: var(--ql-shadow) !important;
}

${ROOT} ${SELECTORS.bgabuttonGray.value},
${ROOT} ${SELECTORS.bgaButton.value}:not(.bga-button--blue) {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-border-width) solid var(--ql-border) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: var(--ql-shadow) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.bgabuttonBlue.value},
${ROOT} ${SELECTORS.bgaButtonBlue.value} {
  background: var(--ql-accent) !important;
  background-image: none !important;
  border-color: var(--ql-accent) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: none !important;
  color: var(--ql-accent-text) !important;
}

${ROOT} ${SELECTORS.bgabuttonBlue.value}:hover,
${ROOT} ${SELECTORS.bgaButtonBlue.value}:hover {
  background: var(--ql-accent-hover) !important;
  border-color: var(--ql-accent-hover) !important;
}

${ROOT} ${SELECTORS.footer.value} {
  background: var(--ql-footer-bg) !important;
  background-image: none !important;
  color: var(--ql-footer-text);
}

${ROOT} ${SELECTORS.footer.value} a {
  color: var(--ql-footer-text);
}

${ROOT} ${SELECTORS.chatWindowLogsZone.value} {
  background: var(--ql-surface) !important;
  color: var(--ql-text);
}

${GAME} ${SELECTORS.logs.value},
${GAME} ${SELECTORS.leftSide.value},
${GAME} ${SELECTORS.rightSide.value} {
  color: var(--ql-text);
}

${GAME} ${SELECTORS.logs.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-border-width) solid var(--ql-border);
  border-radius: var(--ql-radius);
  box-shadow: var(--ql-shadow) !important;
  padding: var(--ql-pad);
}
${profileCss ? `\n${profileCss}` : ''}
`.trim();
}
