/**
 * Central BGA selector registry.
 * `verified: true` means the selector was confirmed on the live site or in BGA's current CSS.
 * Unverified selectors must not be used by the default theme.
 */
export const SELECTORS = {
  html: { value: 'html', verified: true, purpose: 'Root element and theme tokens' },
  body: { value: 'body', verified: true, purpose: 'Page body, including #ebd-body' },
  topbar: { value: '#topbar', verified: true, purpose: 'Main site header bar' },
  menuBar: { value: '.bga-menu-bar', verified: true, purpose: 'Primary navigation bar' },
  menuSubbar: { value: '.bga-menu-subbar', verified: true, purpose: 'Secondary navigation bar' },
  subMenu: { value: '.bga-sub-menu', verified: true, purpose: 'Desktop games submenu bar' },
  subMenuItem: { value: '.bga-sub-menu-item', verified: true, purpose: 'Desktop submenu links' },
  subMenuItemActive: {
    value: '.bga-sub-menu-item--active',
    verified: true,
    purpose: 'Active desktop submenu link',
  },
  menuItem: {
    value: '.bga-menu-bar-items__menu-item',
    verified: true,
    purpose: 'Primary navigation links',
  },
  menuItemActive: {
    value: '.bga-menu-bar-items__menu-item--active',
    verified: true,
    purpose: 'Active primary navigation link',
  },
  bgaLink: { value: '.bga-link', verified: true, purpose: 'Standard BGA text links' },
  omniBar: { value: '.bga-omni-bar', verified: true, purpose: 'Header search bar wrapper' },
  omniForm: { value: '.bga-omni-bar form', verified: true, purpose: 'Header search field' },
  omniButton: {
    value: '.bga-omni-bar_button',
    verified: true,
    purpose: 'Header search submit button',
  },
  omniInput: {
    value: '.bga-omni-bar input',
    verified: true,
    purpose: 'Header search text field',
  },
  omniPlaceholder: {
    value: '.bga-omni-bar input[readonly]',
    verified: true,
    purpose: 'Animated search placeholder overlay',
  },
  langSwitcher: {
    value: '.bga-lang-switcher',
    verified: true,
    purpose: 'Header language switcher',
  },
  dropdownList: {
    value: '.bga-dropdown__list',
    verified: true,
    purpose: 'Header dropdown panel',
  },
  dropdownOptions: {
    value: '.bga-dropdown__options',
    verified: true,
    purpose: 'Header dropdown option list',
  },
  languageGrid: {
    value: '.bga-preferences-languages-list__grid',
    verified: true,
    purpose: 'Language dropdown grid',
  },
  languageOption: {
    value: '.bga-preferences-languages-list__element',
    verified: true,
    purpose: 'Language dropdown option',
  },
  playerMenu: {
    value: '.bga-player-menu',
    verified: true,
    purpose: 'Player account drawer',
  },
  playerMenuTop: {
    value: '.bga-player-menu__top',
    verified: true,
    purpose: 'Player drawer header surface',
  },
  playerMenuBottom: {
    value: '.bga-player-menu__bottom',
    verified: true,
    purpose: 'Player drawer footer surface',
  },
  gray211Text: {
    value: '.text-bga-gray-211',
    verified: true,
    purpose: 'Muted action text such as Add on the game panel',
  },
  gray78Text: {
    value: '.text-bga-gray-78',
    verified: true,
    purpose: 'Default tableview top bar text color',
  },
  gray400Text: {
    value: '.text-gray-400',
    verified: true,
    purpose: 'Faint secondary labels such as ranking captions',
  },
  chatNotifyLabel: {
    value: '.chatbarinput_stopnotif, #chatbarinput_stopnotif_general',
    verified: true,
    purpose: 'Chat notification checkbox label on the wood chat dock',
  },
  bgabuttonDisabled: {
    value: '.bgabutton_disabled',
    verified: true,
    purpose: 'Disabled legacy button',
  },
  nativeSelect: { value: 'select', verified: true, purpose: 'Native table option selects' },
  dijitTextBox: { value: '.dijitTextBox', verified: true, purpose: 'Dojo text and combo fields' },
  dijitSelect: { value: '.dijitSelect', verified: true, purpose: 'Dojo select control' },
  dijitComboBox: { value: '.dijitComboBox', verified: true, purpose: 'Dojo combo box' },
  dijitMenu: { value: '.dijitMenu', verified: true, purpose: 'Dojo dropdown menu panel' },
  dijitMenuItem: { value: '.dijitMenuItem', verified: true, purpose: 'Dojo dropdown menu item' },
  dijitMenuItemHover: {
    value: '.dijitMenuItemHover',
    verified: true,
    purpose: 'Hovered Dojo dropdown menu item; CSS-confirmed',
  },
  dijitMenuItemSelected: {
    value: '.dijitMenuItemSelected',
    verified: true,
    purpose: 'Selected Dojo dropdown menu item; CSS-confirmed',
  },
  langRedirection: {
    value: '#lang_redirection',
    verified: true,
    purpose: 'Language suggestion banner',
  },
  gameTranslationWarning: {
    value: '#game_translation_warning',
    verified: true,
    purpose: 'Table translation warning; CSS-confirmed',
  },
  mainsiteTranslationWarning: {
    value: '#mainsite_translation_warning',
    verified: true,
    purpose: 'Site translation warning banner',
  },
  progressValueName: {
    value: '.progressbar_valuename',
    verified: true,
    purpose: 'Progress bar label on the unfilled track',
  },
  progressValueNameFilled: {
    value: '.progressbar_content .progressbar_valuename',
    verified: true,
    purpose: 'Progress bar label clipped to the filled track',
  },
  progressValueLink: {
    value: '.progressbar_valuename a',
    verified: true,
    purpose: 'Links inside progress labels; tracks stay light in every preset',
  },
  progressWhiteBackground: {
    value: '.progressbar_white_background',
    verified: true,
    purpose: 'News translation progress wrapper; CSS-confirmed',
  },
  languagePreferenceTip: {
    value: '.language_preference_tip',
    verified: true,
    purpose: 'News language tip banner; CSS-confirmed',
  },
  arenaDarkFillLabel: {
    value: '.arena_3 .progressbar_content .progressbar_valuename',
    verified: true,
    purpose: 'Arena label on the dark gray fill; CSS-confirmed',
  },
  smallText: {
    value: '.smalltext',
    verified: true,
    purpose: 'Secondary table and player helper text',
  },
  newsDate: {
    value: '.newsdate',
    verified: true,
    purpose: 'News article date',
  },
  newsTitle: {
    value: '.news-full-block h3',
    verified: true,
    purpose: 'News article heading',
  },
  logEntry: {
    value: '#logs .log',
    verified: true,
    purpose: 'Game log line; CSS-confirmed, live in-game pending',
  },
  logTimestamp: {
    value: '#logs .timestamp',
    verified: true,
    purpose: 'Game log timestamp; CSS-confirmed, live in-game pending',
  },
  chatTimestamp: {
    value: '.chatwindowlogs_zone .timestamp',
    verified: true,
    purpose: 'Chat log timestamp; CSS-confirmed',
  },
  footer: { value: '#overall-footer', verified: true, purpose: 'Site footer' },
  footerTopButton: {
    value: '#overall_footer_topbutton',
    verified: true,
    purpose: 'Footer back-to-top control',
  },
  grayTray: {
    value: '.bg-bga-gray-211',
    verified: true,
    purpose: 'Legacy gray grouping tray used on community and similar pages',
  },
  pageContent: { value: '#page-content', verified: true, purpose: 'Main page content wrapper' },
  mainContent: { value: '#main-content', verified: true, purpose: 'Inner main content wrapper' },
  pageSection: { value: '.bga-page-section', verified: true, purpose: 'Standard page section wrapper' },
  pageSectionContent: {
    value: '.bga-page-section__content',
    verified: true,
    purpose: 'Inner surface of a page section',
  },
  pageSectionTitle: {
    value: '.bga-page-section__title',
    verified: true,
    purpose: 'Page section heading',
  },
  pageSectionShadow: {
    value: '.bga-page-section-shadow',
    verified: true,
    purpose: 'Section drop shadow utility',
  },
  gameBrowserPanel: {
    value: '.bga-game-browser__panel',
    verified: true,
    purpose: 'Catalog filter and carousel panels',
  },
  gameBrowserTitle: {
    value: '.bga-game-browser-panel-title__button',
    verified: true,
    purpose: 'Catalog section titles',
  },
  filterTag: { value: '.bga-filter-tag', verified: true, purpose: 'Catalog filter chips' },
  filterTagActive: {
    value: '.bga-filter-tag--active',
    verified: true,
    purpose: 'Selected catalog filter chip',
  },
  gameItem: { value: '.bga-game-item', verified: true, purpose: 'Catalog game tile link' },
  gameItemBordered: {
    value: '.bga-game-item__bordered',
    verified: true,
    purpose: 'Catalog game tile frame',
  },
  gameItemMask: {
    value: '.bga-game-item-background-mask',
    verified: true,
    purpose: 'Catalog game tile image mask',
  },
  gamePanel: { value: '.bga-game-panel', verified: true, purpose: 'Game panel page wrapper' },
  gamePanelContent: {
    value: '.bga-game-panel__content-wrapper',
    verified: true,
    purpose: 'Game panel content wrapper',
  },
  blockPanel: { value: '.block-panel', verified: true, purpose: 'Game panel block container' },
  panelBlock: { value: '.panel-block', verified: true, purpose: 'Game panel inner block' },
  rankingEntry: { value: '.bga-ranking-entry', verified: true, purpose: 'Ranking list row' },
  gameInfoLabel: { value: '.game-info__label', verified: true, purpose: 'Game metadata label' },
  roundedbox: { value: '.roundedbox', verified: true, purpose: 'Legacy rounded container' },
  gametableBox: { value: '#gametable_box', verified: true, purpose: 'Table lobby header panel' },
  pageheader: { value: '#pageheader', verified: true, purpose: 'Table lobby inner header surface' },
  pageHeaderTitle: {
    value: '#pageheader h2',
    verified: true,
    purpose: 'Table lobby heading inside the header panel',
  },
  gamesetupPanel: { value: '#gamesetup_panel', verified: true, purpose: 'Table setup and options panel' },
  pageSectionLegacy: { value: '.pagesection', verified: true, purpose: 'Legacy table page section' },
  pageSectionLegacyTitle: {
    value: '.pagesection__title',
    verified: true,
    purpose: 'Legacy table section heading',
  },
  pageSectionLegacyContent: {
    value: '.pagesection__content',
    verified: true,
    purpose: 'Legacy table section surface',
  },
  gameoptionDescription: {
    value: '.gameoption_description',
    verified: true,
    purpose: 'Table option label',
  },
  activePlayer: { value: '.active_player', verified: true, purpose: 'Table player card' },
  playerName: {
    value: '.playername',
    verified: true,
    purpose: 'Player name link on table and lobby chrome',
  },
  reputationBar: {
    value: '.progressbar_reputation',
    verified: true,
    purpose: 'Player reputation bar; keep original status colors',
  },
  bgabutton: { value: '.bgabutton', verified: true, purpose: 'Legacy BGA button' },
  bgabuttonLabel: {
    value: '.bgabutton span',
    verified: true,
    purpose: 'Legacy button label; BGA sets a fixed blue that fails on dark surfaces',
  },
  bgabuttonBlue: { value: '.bgabutton_blue', verified: true, purpose: 'Legacy primary button' },
  bgabuttonGray: { value: '.bgabutton_gray', verified: true, purpose: 'Legacy secondary button' },
  bgabuttonRed: { value: '.bgabutton_red', verified: true, purpose: 'Legacy destructive or join button' },
  bgaButton: { value: '.bga-button', verified: true, purpose: 'Current BGA button' },
  bgaButtonBlue: { value: '.bga-button--blue', verified: true, purpose: 'Current primary button' },
  bgaButtonGray: {
    value: '.bga-button--gray',
    verified: true,
    purpose: 'Current secondary button; CSS-confirmed ::after outline',
  },
  bgaButtonTeal: {
    value: '.bga-button--teal',
    verified: true,
    purpose: 'Current teal secondary action button',
  },
  bgaButtonRed: {
    value: '.bga-button--red',
    verified: true,
    purpose: 'Current destructive button; CSS-confirmed',
  },
  bgaButtonGreen: {
    value: '.bga-button--green',
    verified: true,
    purpose: 'Current green button; CSS-confirmed',
  },
  bgaButtonYellow: {
    value: '.bga-button--yellow',
    verified: true,
    purpose: 'Current yellow button; CSS-confirmed',
  },
  bgaButtonPurple: {
    value: '.bga-button--purple',
    verified: true,
    purpose: 'Current purple button; CSS-confirmed',
  },
  bgaButtonGreenOnBlue: {
    value: '.bga-button--green-on-blue',
    verified: true,
    purpose: 'Current split green-on-blue button; CSS-confirmed',
  },
  bgaButtonGreenOnGray: {
    value: '.bga-button--green-on-gray',
    verified: true,
    purpose: 'Current split green-on-gray button; CSS-confirmed',
  },
  bgaButtonLightGreen: {
    value: '.bga-button--light-green',
    verified: true,
    purpose: 'Current light green button; CSS-confirmed',
  },
  bgaButtonWhite: {
    value: '.bga-button--white',
    verified: true,
    purpose: 'Current white button; CSS-confirmed',
  },
  bgaButtonTransparent: {
    value: '.bga-button--transparent',
    verified: true,
    purpose: 'Current transparent button; CSS-confirmed',
  },
  bgaButtonDarkgray: {
    value: '.bga-button--darkgray',
    verified: true,
    purpose: 'Current dark gray button; CSS-confirmed',
  },
  bgaButtonOrange: {
    value: '.bga-button--orange',
    verified: true,
    purpose: 'Current orange button; CSS-confirmed',
  },
  bgaButtonHolder: {
    value: '.bga-button-holder',
    verified: true,
    purpose: 'Current button wrapper that carries the native drop shadow',
  },
  bgaButtonHolderRinged: {
    value: '.bga-button-holder--ringed',
    verified: true,
    purpose: 'Current button wrapper with a status ring; keep the ring',
  },
  bgabuttonSquare: {
    value: '.bgabutton_square',
    verified: true,
    purpose: 'Legacy square button; CSS-confirmed',
  },
  bgaButtonSquare: {
    value: '.bga-button--square',
    verified: true,
    purpose: 'Current square button; CSS-confirmed',
  },
  bgabuttonPurple: {
    value: '.bgabutton_purple',
    verified: true,
    purpose: 'Legacy purple button',
  },
  bgabuttonGreen: {
    value: '.bgabutton_green',
    verified: true,
    purpose: 'Legacy green button; CSS-confirmed',
  },
  bgabuttonYellow: {
    value: '.bgabutton_yellow',
    verified: true,
    purpose: 'Legacy yellow button; CSS-confirmed',
  },
  bgabuttonDarkgray: {
    value: '.bgabutton_darkgray',
    verified: true,
    purpose: 'Legacy dark gray button; CSS-confirmed',
  },
  shadowMedium: { value: '.bga-item-shadow-medium', verified: true, purpose: 'Medium item shadow' },
  shadowStrong: { value: '.bga-item-shadow-strong', verified: true, purpose: 'Strong item shadow' },
  hoverShadow: { value: '.bga-hover-shadow', verified: true, purpose: 'Hover shadow utility' },
  modalShadow: { value: '.bga-modal-shadow', verified: true, purpose: 'Modal shadow utility' },
  whiteblock: {
    value: '.whiteblock',
    verified: true,
    purpose: 'Table and game chrome grouping container',
  },
  playerBoard: {
    value: '.player-board',
    verified: true,
    purpose: 'Player panel chrome; CSS-confirmed, live iframe pending',
  },
  logs: {
    value: '#logs',
    verified: true,
    purpose: 'Game log container; CSS-confirmed, live iframe pending',
  },
  gameInterface: {
    value: 'body.game_interface',
    verified: true,
    purpose: 'In-game page body flag inside the tableview iframe; CSS-confirmed',
  },
  connectStatus: {
    value: '#connect_status',
    verified: true,
    purpose: 'Game and table loading status box',
  },
  tableviewShell: {
    value: '.bga-tableview-shell',
    verified: true,
    purpose: 'Modern tableview wrapper around the game iframe',
  },
  tableviewFrame: {
    value: '.bga-tableview-frame',
    verified: true,
    purpose: 'Modern tableview iframe host',
  },
  tableviewTopbar: {
    value: '.bga-tableview-topbar',
    verified: true,
    purpose: 'Modern tableview top bar that replaces the site menu',
  },
  tableviewTopbarControls: {
    value: '.bga-tableview-topbar-controls',
    verified: true,
    purpose: 'Modern tableview top bar icon controls',
  },
  tableviewGameResults: {
    value: '.bga-tableview-game-results',
    verified: true,
    purpose: 'Modern tableview end-of-game results strip',
  },
  tableModule: { value: '#table-module', verified: true, purpose: 'Table lobby module wrapper' },
  tableListItem: {
    value: '.bga-table-list-item',
    verified: true,
    purpose: 'Current table listing card',
  },
  tableListItemMain: {
    value: '.bga-table-list-item__main',
    verified: true,
    purpose: 'Table listing card body; keep the colored header intact',
  },
  tableListItemPlayers: {
    value: '.bga-table-list-item__players-list',
    verified: true,
    purpose: 'Table listing player row',
  },
  tableListItemBackground: {
    value: '.bga-table-list-item__background',
    verified: true,
    purpose: 'Table listing status color; do not restyle by default',
  },
  communityModule: {
    value: '#community-module',
    verified: true,
    purpose: 'Community page module wrapper',
  },
  headlinesModule: {
    value: '#headlines-module',
    verified: true,
    purpose: 'News page module wrapper',
  },
  newsFullBlock: { value: '.news-full-block', verified: true, purpose: 'News article block' },
  portlet: { value: '.portlet', verified: true, purpose: 'News sidebar portlet' },
  portletTitle: { value: '.portlet__title', verified: true, purpose: 'News sidebar portlet heading' },
  portletContent: {
    value: '.portlet__content',
    verified: true,
    purpose: 'News sidebar portlet surface',
  },
  portletLink: {
    value: '.portlet__content a',
    verified: true,
    purpose: 'News sidebar links that keep the browser default blue',
  },
  controlPanelMenu: {
    value: '.controlpanelmenu',
    verified: true,
    purpose: 'Community and control panel menu surface',
  },
  controlPanelTitle: {
    value: '.controlpanelmenu .title',
    verified: true,
    purpose: 'Community control panel heading',
  },
  controlPanelSubtitle: {
    value: '.controlpanelmenu .subtitle',
    verified: true,
    purpose: 'Community control panel helper text',
  },
  chatWindowLogs: {
    value: '.chatwindowlogs',
    verified: true,
    purpose: 'Chat window log panel',
  },
  chatWindowLogsZone: {
    value: '.chatwindowlogs_zone',
    verified: true,
    purpose: 'Chat window message list',
  },
  leftSide: {
    value: '#left-side',
    verified: true,
    purpose: 'In-game left chrome column; CSS-confirmed, live iframe pending',
  },
  rightSide: {
    value: '#right-side',
    verified: true,
    purpose: 'In-game right chrome column; CSS-confirmed, live iframe pending',
  },
  tableInfos: {
    value: '#tableinfos',
    verified: true,
    purpose: 'In-game top bar table, move, and progress labels',
  },
} as const;

export type SelectorKey = keyof typeof SELECTORS;

export function selector(key: SelectorKey): string {
  return SELECTORS[key].value;
}
