import type { PresetId } from '@/settings/types';
import type { LocaleId } from './locales';

export interface Messages {
  unofficial: string;
  tagline: string;
  theme: string;
  onUsing: string;
  off: string;
  look: string;
  choosePreset: string;
  language: string;
  autoLanguage: string;
  turnOff: string;
  turnOn: string;
  note: string;
  presets: Record<PresetId, string>;
}

export const MESSAGES: Record<LocaleId, Messages> = {
  en: {
    unofficial: 'Unofficial extension',
    tagline: 'A quieter look for Board Game Arena.',
    theme: 'Theme',
    onUsing: 'On. Using {preset}.',
    off: 'Off. Board Game Arena keeps its original look.',
    look: 'Look',
    choosePreset: 'Choose a preset',
    language: 'Language',
    autoLanguage: 'Browser',
    turnOff: 'Turn QuietLayer off',
    turnOn: 'Turn QuietLayer on',
    note: 'If BGA dark mode is already on, QuietLayer steps aside. Not affiliated with Board Game Arena.',
    presets: {
      'quiet-light': 'Cool gray page with white panels.',
      'neutral-soft': 'Warm paper tones and softer contrast.',
      'focus-compact': 'Tighter spacing and smaller type.',
      'quiet-dark': 'Dark page and panels. Native BGA dark still wins.',
    },
  },
  ca: {
    unofficial: 'Extensió no oficial',
    tagline: 'Un aspecte més tranquil per a Board Game Arena.',
    theme: 'Tema',
    onUsing: 'Activat. S’usa {preset}.',
    off: 'Desactivat. Board Game Arena manté l’aspecte original.',
    look: 'Aspecte',
    choosePreset: 'Tria un preset',
    language: 'Idioma',
    autoLanguage: 'Navegador',
    turnOff: 'Desactiva QuietLayer',
    turnOn: 'Activa QuietLayer',
    note: 'Si el mode fosc de BGA ja és actiu, QuietLayer es retira. No està afiliada amb Board Game Arena.',
    presets: {
      'quiet-light': 'Pàgina gris freda amb panells blancs.',
      'neutral-soft': 'Tons de paper càlid i contrast més suau.',
      'focus-compact': 'Espaiat més just i tipografia més petita.',
      'quiet-dark': 'Pàgina i panells foscos. El mode fosc de BGA continua tenint prioritat.',
    },
  },
  es: {
    unofficial: 'Extensión no oficial',
    tagline: 'Un aspecto más tranquilo para Board Game Arena.',
    theme: 'Tema',
    onUsing: 'Activado. Se usa {preset}.',
    off: 'Desactivado. Board Game Arena mantiene su aspecto original.',
    look: 'Aspecto',
    choosePreset: 'Elige un preset',
    language: 'Idioma',
    autoLanguage: 'Navegador',
    turnOff: 'Desactivar QuietLayer',
    turnOn: 'Activar QuietLayer',
    note: 'Si el modo oscuro de BGA ya está activo, QuietLayer se aparta. No está afiliada a Board Game Arena.',
    presets: {
      'quiet-light': 'Página gris fría con paneles blancos.',
      'neutral-soft': 'Tonos de papel cálido y contraste más suave.',
      'focus-compact': 'Espaciado más justo y tipografía más pequeña.',
      'quiet-dark': 'Página y paneles oscuros. El modo oscuro de BGA sigue teniendo prioridad.',
    },
  },
  fr: {
    unofficial: 'Extension non officielle',
    tagline: 'Un aspect plus calme pour Board Game Arena.',
    theme: 'Thème',
    onUsing: 'Activé. Utilise {preset}.',
    off: 'Désactivé. Board Game Arena garde son aspect d’origine.',
    look: 'Apparence',
    choosePreset: 'Choisir un préréglage',
    language: 'Langue',
    autoLanguage: 'Navigateur',
    turnOff: 'Désactiver QuietLayer',
    turnOn: 'Activer QuietLayer',
    note: 'Si le mode sombre de BGA est déjà actif, QuietLayer s’efface. Non affiliée à Board Game Arena.',
    presets: {
      'quiet-light': 'Page gris froid avec panneaux blancs.',
      'neutral-soft': 'Tons papier chauds et contraste plus doux.',
      'focus-compact': 'Espacement plus serré et texte plus petit.',
      'quiet-dark': 'Page et panneaux sombres. Le mode sombre de BGA reste prioritaire.',
    },
  },
  de: {
    unofficial: 'Inoffizielle Erweiterung',
    tagline: 'Ein ruhigeres Erscheinungsbild für Board Game Arena.',
    theme: 'Design',
    onUsing: 'An. Verwendet {preset}.',
    off: 'Aus. Board Game Arena behält das Originaldesign.',
    look: 'Stil',
    choosePreset: 'Voreinstellung wählen',
    language: 'Sprache',
    autoLanguage: 'Browser',
    turnOff: 'QuietLayer ausschalten',
    turnOn: 'QuietLayer einschalten',
    note: 'Wenn der dunkle BGA-Modus schon aktiv ist, tritt QuietLayer zurück. Nicht mit Board Game Arena verbunden.',
    presets: {
      'quiet-light': 'Kühle graue Seite mit weißen Flächen.',
      'neutral-soft': 'Warme Papiertöne und weicherer Kontrast.',
      'focus-compact': 'Engerer Abstand und kleinere Schrift.',
      'quiet-dark': 'Dunkle Seite und Flächen. Der dunkle BGA-Modus hat weiter Vorrang.',
    },
  },
  it: {
    unofficial: 'Estensione non ufficiale',
    tagline: 'Un aspetto più quieto per Board Game Arena.',
    theme: 'Tema',
    onUsing: 'Attivo. Usa {preset}.',
    off: 'Disattivo. Board Game Arena mantiene l’aspetto originale.',
    look: 'Aspetto',
    choosePreset: 'Scegli un preset',
    language: 'Lingua',
    autoLanguage: 'Browser',
    turnOff: 'Disattiva QuietLayer',
    turnOn: 'Attiva QuietLayer',
    note: 'Se la modalità scura di BGA è già attiva, QuietLayer si fa da parte. Non affiliata a Board Game Arena.',
    presets: {
      'quiet-light': 'Pagina grigio freddo con pannelli bianchi.',
      'neutral-soft': 'Toni carta caldi e contrasto più morbido.',
      'focus-compact': 'Spaziatura più stretta e testo più piccolo.',
      'quiet-dark': 'Pagina e pannelli scuri. La modalità scura di BGA resta prioritaria.',
    },
  },
  pt: {
    unofficial: 'Extensão não oficial',
    tagline: 'Um aspeto mais calmo para o Board Game Arena.',
    theme: 'Tema',
    onUsing: 'Ativo. A usar {preset}.',
    off: 'Desativado. O Board Game Arena mantém o aspeto original.',
    look: 'Aspeto',
    choosePreset: 'Escolher um preset',
    language: 'Idioma',
    autoLanguage: 'Navegador',
    turnOff: 'Desativar QuietLayer',
    turnOn: 'Ativar QuietLayer',
    note: 'Se o modo escuro do BGA já estiver ativo, o QuietLayer afasta-se. Não é afiliada ao Board Game Arena.',
    presets: {
      'quiet-light': 'Página cinzenta fria com painéis brancos.',
      'neutral-soft': 'Tons de papel quente e contraste mais suave.',
      'focus-compact': 'Espaçamento mais justo e texto mais pequeno.',
      'quiet-dark': 'Página e painéis escuros. O modo escuro do BGA continua a ter prioridade.',
    },
  },
};

export function translate(
  locale: LocaleId,
  key: Exclude<keyof Messages, 'presets'>,
  vars: Record<string, string> = {},
): string {
  const template = MESSAGES[locale][key];
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, value),
    template,
  );
}
