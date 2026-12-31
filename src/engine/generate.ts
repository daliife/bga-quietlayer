import { SELECTORS } from '@/bga/selectors';
import { generateGameProfileCss } from '@/games/profiles';
import { resolveTheme } from '@/engine/resolve';
import type { QuietLayerSettings } from '@/settings/types';

const ROOT = `html[data-bga-quietlayer="on"]:not(.dark):not([data-theme="dark"])`;
const SITE = `${ROOT}:not(:has(${SELECTORS.gameInterface.value}))`;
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
  const compactLineHeight = theme.applyFont
    ? `
${ROOT} ${SELECTORS.playerMenu.value},
${ROOT} ${SELECTORS.tableListItem.value} {
  line-height: normal;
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
  --ql-hairline: ${theme.hairline};
  --ql-control-border: ${theme.controlBorder};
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
  --ql-footer-muted: ${theme.footerMuted};
  --ql-card-border: ${theme.cardBorder};
  --ql-danger: #c4332f;
  --palette-bga-main-bgcolor: var(--ql-bg);
  --palette-bga-whitebg: var(--ql-surface);
  --palette-bga-gray-244: var(--ql-bg);
  --palette-bga-gray-233: var(--ql-surface-muted);
  --palette-bga-link: var(--ql-link);
  --bga-button-primary: var(--ql-accent);
  --bga-button-primary-hover: var(--ql-accent-hover);
  --bga-button-primary-active: var(--ql-accent-hover);
  --bga-player-panel-background: var(--ql-surface);
  color: var(--ql-text);
}

${SITE},
${SITE} body {
  background: var(--ql-bg) !important;
  background-image: none !important;
  color: var(--ql-text);${fontRule}
}

${SITE} ${SELECTORS.pageContent.value},
${SITE} ${SELECTORS.mainContent.value} {
  background: transparent !important;
}

${ROOT} ${SELECTORS.tableviewShell.value},
${ROOT} ${SELECTORS.tableviewFrame.value} {
  background: var(--ql-bg) !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.tableviewTopbar.value},
${ROOT} ${SELECTORS.tableviewTopbar.value}${SELECTORS.gray78Text.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  box-shadow: none !important;
  border-bottom: 1px solid var(--ql-hairline);
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.tableviewTopbar.value} ${SELECTORS.gray78Text.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.tableviewTopbarControls.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.tableviewGameResults.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  color: var(--ql-text);
  border-color: var(--ql-hairline);
}

${ROOT} ${SELECTORS.connectStatus.value} {
  color: var(--ql-text);
}

${theme.applyFont ? `${ROOT} body {${fontRule}\n}` : ''}

${ROOT} ${SELECTORS.topbar.value},
${ROOT} ${SELECTORS.menuBar.value},
${ROOT} ${SELECTORS.menuSubbar.value},
${ROOT} ${SELECTORS.subMenu.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  box-shadow: none !important;
  border-bottom: 1px solid var(--ql-hairline);
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.tableInfos.value},
${ROOT} ${SELECTORS.tableInfos.value} ${SELECTORS.gray78Text.value},
${ROOT} ${SELECTORS.tableInfos.value} ${SELECTORS.gray400Text.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.menuItem.value},
${ROOT} ${SELECTORS.menuItem.value}${SELECTORS.bgaLink.value},
${ROOT} ${SELECTORS.subMenuItem.value} {
  color: var(--ql-muted) !important;
  font-weight: 500;
  letter-spacing: 0.01em;
}

${ROOT} ${SELECTORS.menuItemActive.value},
${ROOT} ${SELECTORS.menuItemActive.value}${SELECTORS.bgaLink.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.subMenuItemActive.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.bgaLink.value} {
  color: var(--ql-link) !important;
}

${ROOT} ${SELECTORS.playerName.value} {
  color: ${theme.isDark ? '#7ad4d0' : '#0a6670'} !important;
}

${ROOT} ${SELECTORS.omniForm.value} {
  background: var(--ql-surface-muted) !important;
  border: 1px solid var(--ql-hairline) !important;
  border-radius: 999px 0 0 999px !important;
  box-shadow: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.omniButton.value} {
  background: var(--ql-accent) !important;
  background-image: none !important;
  border-radius: 0 999px 999px 0 !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.omniInput.value}::placeholder,
${ROOT} ${SELECTORS.omniPlaceholder.value} {
  color: var(--ql-muted) !important;
  opacity: 1;
}

${ROOT} ${SELECTORS.langSwitcher.value},
${ROOT} ${SELECTORS.langSwitcher.value} button,
${ROOT} ${SELECTORS.langSwitcher.value} .bga-link {
  color: var(--ql-link) !important;
}

${ROOT} ${SELECTORS.dropdownList.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: 1px solid var(--ql-control-border) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.languageGrid.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
}

${ROOT} ${SELECTORS.languageOption.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border-color: var(--ql-control-border) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.languageOption.value}:hover {
  background: var(--ql-surface-muted) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.playerMenu.value},
${ROOT} ${SELECTORS.playerMenuTop.value},
${ROOT} ${SELECTORS.playerMenuBottom.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.gray211Text.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.gray400Text.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.chatNotifyLabel.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.langRedirection.value} {
  background: var(--ql-surface) !important;
  border: var(--ql-card-border) !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.gameTranslationWarning.value},
${ROOT} ${SELECTORS.mainsiteTranslationWarning.value} {
  background-color: #edbab7 !important;
  background-image: none !important;
  border: 1px solid #c98984 !important;
  border-radius: var(--ql-radius) !important;
  box-shadow: none !important;
  color: #1c1c1c !important;
}

${ROOT} ${SELECTORS.gameTranslationWarning.value} a,
${ROOT} ${SELECTORS.mainsiteTranslationWarning.value} a {
  color: #1a3f73 !important;
}

${ROOT} ${SELECTORS.progressValueName.value},
${ROOT} ${SELECTORS.progressValueNameFilled.value} {
  color: #1c1c1c !important;
}

${ROOT} ${SELECTORS.progressValueLink.value} {
  color: #1a3f73 !important;
}

${ROOT} ${SELECTORS.progressWhiteBackground.value} {
  background-color: var(--ql-surface) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.languagePreferenceTip.value} {
  background-color: #ffffe0 !important;
  color: #1c1c1c !important;
}

${ROOT} ${SELECTORS.languagePreferenceTip.value} a {
  color: #1a3f73 !important;
}

${ROOT} ${SELECTORS.arenaDarkFillLabel.value} {
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.smallText.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.newsFullBlock.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-card-border);
  border-radius: var(--ql-radius);
  box-shadow: none !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.newsTitle.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.newsDate.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.portletLink.value} {
  color: var(--ql-link) !important;
}

${ROOT} ${SELECTORS.controlPanelTitle.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.controlPanelSubtitle.value} {
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.gameBrowserPanel.value} {
  background: transparent !important;
  background-image: none !important;
  border: 0;
  box-shadow: none !important;
  padding-block: var(--ql-gap);
}

${ROOT} ${SELECTORS.gameBrowserTitle.value} {
  color: var(--ql-text) !important;
  font-weight: 600 !important;
  letter-spacing: -0.03em;
}

${ROOT} ${SELECTORS.filterTag.value} {
  border-radius: 999px !important;
  font-weight: 500 !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.gameItemBordered.value},
${ROOT} ${SELECTORS.gameItemMask.value} {
  border-radius: var(--ql-radius) !important;
  overflow: hidden;
}

${ROOT} ${SELECTORS.grayTray.value} {
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.pageSection.value},
${ROOT} ${SELECTORS.pageSectionLegacy.value} {
  margin-bottom: var(--ql-gap);
}

${ROOT} ${SELECTORS.pageSectionContent.value},
${ROOT} ${SELECTORS.pageSectionLegacyContent.value},
${ROOT} ${SELECTORS.portletContent.value},
${ROOT} ${SELECTORS.controlPanelMenu.value},
${ROOT} ${SELECTORS.roundedbox.value},
${ROOT} ${SELECTORS.blockPanel.value},
${ROOT} ${SELECTORS.whiteblock.value},
${ROOT} ${SELECTORS.activePlayer.value},
${ROOT} ${SELECTORS.gamesetupPanel.value},
${ROOT} ${SELECTORS.tableListItem.value},
${ROOT} ${SELECTORS.chatWindowLogs.value} {
  background-color: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-card-border);
  border-radius: var(--ql-radius);
  box-shadow: none !important;
  color: var(--ql-text);
}

${ROOT} ${SELECTORS.pageheader.value} {
  background-color: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-card-border);
  border-radius: var(--ql-radius);
  box-shadow: none !important;
  color: var(--ql-text);
  margin-bottom: var(--ql-gap);
  padding-bottom: var(--ql-pad);
}

${ROOT} ${SELECTORS.pageHeaderTitle.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.gametableBox.value} {
  background-color: transparent !important;
  background-image: none !important;
  border: 0;
  border-radius: 0;
  box-shadow: none !important;
  color: var(--ql-text);
  padding: var(--ql-pad);
}

${ROOT} ${SELECTORS.tableListItem.value} {
  box-sizing: border-box;
}

${ROOT} ${SELECTORS.tableListItemMain.value},
${ROOT} ${SELECTORS.tableListItemPlayers.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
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
  font-weight: 500;
  letter-spacing: -0.01em;
}

${ROOT} ${SELECTORS.pageSectionShadow.value},
${ROOT} ${SELECTORS.shadowMedium.value},
${ROOT} ${SELECTORS.shadowStrong.value},
${ROOT} ${SELECTORS.hoverShadow.value},
${ROOT} ${SELECTORS.modalShadow.value} {
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.bgabutton.value},
${ROOT} ${SELECTORS.bgaButton.value} {
  background-image: none !important;
  box-shadow: none !important;
  border: 1px solid transparent !important;
  border-radius: var(--ql-radius) !important;
  font-weight: 550;
}

${ROOT} ${SELECTORS.bgabutton.value}::before,
${ROOT} ${SELECTORS.bgabutton.value}::after,
${ROOT} ${SELECTORS.bgaButton.value}::before,
${ROOT} ${SELECTORS.bgaButton.value}::after {
  content: none !important;
  border: 0 !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.bgabuttonSquare.value},
${ROOT} ${SELECTORS.bgaButtonSquare.value} {
  border-radius: 0 !important;
}

${ROOT} ${SELECTORS.bgaButtonHolder.value}:not(${SELECTORS.bgaButtonHolderRinged.value}) {
  box-shadow: none !important;
  border-radius: var(--ql-radius) !important;
}

${ROOT} ${SELECTORS.bgabuttonLabel.value} {
  color: inherit !important;
}

${ROOT} ${SELECTORS.bgabutton.value}:focus-visible,
${ROOT} ${SELECTORS.bgaButton.value}:focus-visible,
${ROOT} ${SELECTORS.filterTag.value}:focus-visible,
${ROOT} ${SELECTORS.languageOption.value}:focus-visible,
${ROOT} ${SELECTORS.omniButton.value}:focus-visible {
  outline: 2px solid var(--ql-accent) !important;
  outline-offset: 2px;
}

${ROOT} ${SELECTORS.bgabuttonGray.value},
${ROOT} ${SELECTORS.bgaButtonGray.value},
${ROOT} ${SELECTORS.bgaButton.value}:not(${SELECTORS.bgaButtonBlue.value}):not(${SELECTORS.bgaButtonTeal.value}):not(${SELECTORS.bgaButtonRed.value}):not(${SELECTORS.bgaButtonGreen.value}):not(${SELECTORS.bgaButtonYellow.value}):not(${SELECTORS.bgaButtonPurple.value}):not(${SELECTORS.bgaButtonDarkgray.value}):not(${SELECTORS.bgaButtonOrange.value}):not(${SELECTORS.bgaButtonLightGreen.value}):not(${SELECTORS.bgaButtonGreenOnBlue.value}):not(${SELECTORS.bgaButtonGreenOnGray.value}):not(${SELECTORS.bgaButtonTransparent.value}) {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: 1px solid var(--ql-control-border) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.bgabuttonGray.value}:hover,
${ROOT} ${SELECTORS.bgabuttonGray.value}:active,
${ROOT} ${SELECTORS.bgaButtonGray.value}:hover,
${ROOT} ${SELECTORS.bgaButtonGray.value}:active,
${ROOT} ${SELECTORS.bgaButton.value}:not(${SELECTORS.bgaButtonBlue.value}):not(${SELECTORS.bgaButtonTeal.value}):not(${SELECTORS.bgaButtonRed.value}):not(${SELECTORS.bgaButtonGreen.value}):not(${SELECTORS.bgaButtonYellow.value}):not(${SELECTORS.bgaButtonPurple.value}):not(${SELECTORS.bgaButtonDarkgray.value}):not(${SELECTORS.bgaButtonOrange.value}):not(${SELECTORS.bgaButtonLightGreen.value}):not(${SELECTORS.bgaButtonGreenOnBlue.value}):not(${SELECTORS.bgaButtonGreenOnGray.value}):not(${SELECTORS.bgaButtonTransparent.value}):hover,
${ROOT} ${SELECTORS.bgaButton.value}:not(${SELECTORS.bgaButtonBlue.value}):not(${SELECTORS.bgaButtonTeal.value}):not(${SELECTORS.bgaButtonRed.value}):not(${SELECTORS.bgaButtonGreen.value}):not(${SELECTORS.bgaButtonYellow.value}):not(${SELECTORS.bgaButtonPurple.value}):not(${SELECTORS.bgaButtonDarkgray.value}):not(${SELECTORS.bgaButtonOrange.value}):not(${SELECTORS.bgaButtonLightGreen.value}):not(${SELECTORS.bgaButtonGreenOnBlue.value}):not(${SELECTORS.bgaButtonGreenOnGray.value}):not(${SELECTORS.bgaButtonTransparent.value}):active {
  background: var(--ql-surface-muted) !important;
  background-image: none !important;
}

${ROOT} ${SELECTORS.bgaButtonTransparent.value},
${ROOT} ${SELECTORS.bgaButtonTransparent.value}:hover,
${ROOT} ${SELECTORS.bgaButtonTransparent.value}:active {
  background: transparent !important;
  background-image: none !important;
  border-color: transparent !important;
  box-shadow: none !important;
  color: inherit !important;
}

${ROOT} ${SELECTORS.bgaButtonTeal.value},
${ROOT} ${SELECTORS.bgaButtonTeal.value}:hover,
${ROOT} ${SELECTORS.bgaButtonTeal.value}:active {
  background: #0b6f7c !important;
  background-image: none !important;
  border: 1px solid #0b6f7c !important;
  color: #ffffff !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.bgabuttonBlue.value},
${ROOT} ${SELECTORS.bgaButtonBlue.value} {
  background: var(--ql-accent) !important;
  background-image: none !important;
  border: 1px solid ${theme.isDark ? 'var(--ql-link)' : 'var(--ql-accent)'} !important;
  color: var(--ql-accent-text) !important;
}

${ROOT} ${SELECTORS.bgabuttonBlue.value}:hover,
${ROOT} ${SELECTORS.bgabuttonBlue.value}:active,
${ROOT} ${SELECTORS.bgaButtonBlue.value}:hover,
${ROOT} ${SELECTORS.bgaButtonBlue.value}:active {
  background: var(--ql-accent-hover) !important;
  background-image: none !important;
  border-color: var(--ql-accent-hover) !important;
}

${ROOT} ${SELECTORS.bgabuttonRed.value},
${ROOT} ${SELECTORS.bgabuttonRed.value}:hover,
${ROOT} ${SELECTORS.bgabuttonRed.value}:active,
${ROOT} ${SELECTORS.bgaButtonRed.value},
${ROOT} ${SELECTORS.bgaButtonRed.value}:hover,
${ROOT} ${SELECTORS.bgaButtonRed.value}:active {
  background: var(--ql-danger) !important;
  background-image: none !important;
  border: 1px solid var(--ql-danger) !important;
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.bgabuttonPurple.value},
${ROOT} ${SELECTORS.bgabuttonPurple.value}:hover,
${ROOT} ${SELECTORS.bgabuttonPurple.value}:active,
${ROOT} ${SELECTORS.bgaButtonPurple.value},
${ROOT} ${SELECTORS.bgaButtonPurple.value}:hover,
${ROOT} ${SELECTORS.bgaButtonPurple.value}:active {
  background: #6a279e !important;
  background-image: none !important;
  border: 1px solid #6a279e !important;
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.bgabuttonGreen.value},
${ROOT} ${SELECTORS.bgabuttonGreen.value}:hover,
${ROOT} ${SELECTORS.bgabuttonGreen.value}:active,
${ROOT} ${SELECTORS.bgaButtonGreen.value},
${ROOT} ${SELECTORS.bgaButtonGreen.value}:hover,
${ROOT} ${SELECTORS.bgaButtonGreen.value}:active,
${ROOT} ${SELECTORS.bgaButtonLightGreen.value},
${ROOT} ${SELECTORS.bgaButtonLightGreen.value}:hover,
${ROOT} ${SELECTORS.bgaButtonLightGreen.value}:active,
${ROOT} ${SELECTORS.bgaButtonGreenOnBlue.value},
${ROOT} ${SELECTORS.bgaButtonGreenOnBlue.value}:hover,
${ROOT} ${SELECTORS.bgaButtonGreenOnBlue.value}:active,
${ROOT} ${SELECTORS.bgaButtonGreenOnGray.value},
${ROOT} ${SELECTORS.bgaButtonGreenOnGray.value}:hover,
${ROOT} ${SELECTORS.bgaButtonGreenOnGray.value}:active {
  background: #4f6b1d !important;
  background-image: none !important;
  border: 1px solid #4f6b1d !important;
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.bgabuttonYellow.value},
${ROOT} ${SELECTORS.bgabuttonYellow.value}:hover,
${ROOT} ${SELECTORS.bgabuttonYellow.value}:active,
${ROOT} ${SELECTORS.bgaButtonYellow.value},
${ROOT} ${SELECTORS.bgaButtonYellow.value}:hover,
${ROOT} ${SELECTORS.bgaButtonYellow.value}:active {
  background: #e0d23a !important;
  background-image: none !important;
  border: 1px solid #e0d23a !important;
  color: #1a1a1a !important;
}

${ROOT} ${SELECTORS.bgabuttonDarkgray.value},
${ROOT} ${SELECTORS.bgabuttonDarkgray.value}:hover,
${ROOT} ${SELECTORS.bgabuttonDarkgray.value}:active,
${ROOT} ${SELECTORS.bgaButtonDarkgray.value},
${ROOT} ${SELECTORS.bgaButtonDarkgray.value}:hover,
${ROOT} ${SELECTORS.bgaButtonDarkgray.value}:active {
  background: #5c5c5c !important;
  background-image: none !important;
  border: 1px solid #5c5c5c !important;
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.bgaButtonOrange.value},
${ROOT} ${SELECTORS.bgaButtonOrange.value}:hover,
${ROOT} ${SELECTORS.bgaButtonOrange.value}:active {
  background: #c45a22 !important;
  background-image: none !important;
  border: 1px solid #c45a22 !important;
  color: #ffffff !important;
}

${ROOT} ${SELECTORS.bgabuttonDisabled.value} {
  background: var(--ql-surface-muted) !important;
  background-image: none !important;
  border: 1px solid var(--ql-hairline) !important;
  color: var(--ql-muted) !important;
}

${ROOT} ${SELECTORS.nativeSelect.value},
${ROOT} ${SELECTORS.dijitTextBox.value},
${ROOT} ${SELECTORS.dijitSelect.value},
${ROOT} ${SELECTORS.dijitComboBox.value} {
  background-color: var(--ql-surface) !important;
  border: 1px solid var(--ql-control-border) !important;
  border-radius: var(--ql-radius) !important;
  color: var(--ql-text) !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.dijitMenu.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: 1px solid var(--ql-control-border) !important;
  border-radius: var(--ql-radius) !important;
  color: var(--ql-text) !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.dijitMenuItem.value} {
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.dijitMenuItem.value}:hover,
${ROOT} ${SELECTORS.dijitMenuItemHover.value},
${ROOT} ${SELECTORS.dijitMenuItemSelected.value} {
  background: var(--ql-surface-muted) !important;
  color: var(--ql-text) !important;
}

${ROOT} ${SELECTORS.footer.value} {
  background: var(--ql-footer-bg) !important;
  background-image: none !important;
  border-top: 0;
  color: var(--ql-footer-text) !important;
}

${ROOT} ${SELECTORS.footer.value} a,
${ROOT} ${SELECTORS.footer.value} h3 {
  color: var(--ql-footer-muted) !important;
}

${ROOT} ${SELECTORS.footerTopButton.value} {
  background: var(--ql-footer-bg) !important;
  background-image: none !important;
  color: var(--ql-footer-text) !important;
  box-shadow: none !important;
}

${ROOT} ${SELECTORS.chatWindowLogsZone.value} {
  background: var(--ql-surface) !important;
  color: var(--ql-text);
}

${GAME} ${SELECTORS.leftSide.value},
${GAME} ${SELECTORS.rightSide.value} {
  background: var(--ql-bg) !important;
  background-image: none !important;
  color: var(--ql-text);
}

${GAME} ${SELECTORS.playerBoard.value} {
  color: var(--ql-text);
}

${GAME} ${SELECTORS.logs.value} {
  background: var(--ql-surface) !important;
  background-image: none !important;
  border: var(--ql-card-border);
  border-radius: var(--ql-radius);
  box-shadow: none !important;
  padding: var(--ql-pad);
  color: var(--ql-text);
}

${GAME} ${SELECTORS.logEntry.value} {
  color: ${theme.isDark ? '#ff9b94' : '#ba0b00'} !important;
}

${ROOT} ${SELECTORS.logTimestamp.value},
${ROOT} ${SELECTORS.chatTimestamp.value} {
  color: var(--ql-muted) !important;
}
${compactLineHeight}${profileCss ? `\n${profileCss}` : ''}
`.trim();
}
