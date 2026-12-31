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
      'quiet-light': 'Everyday cool gray with quiet white panels.',
      'neutral-soft': 'Warm paper surfaces for longer sessions.',
      'focus-compact': 'Denser layout with clearer edges for scanning.',
      'quiet-dark': 'Dark page with lifted panels. Native BGA dark still wins.',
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
      'quiet-light': 'Gris fred per al dia a dia, amb panells blancs discrets.',
      'neutral-soft': 'Superfícies de paper càlid per a sessions llargues.',
      'focus-compact': 'Més dens, amb vores més clares per revisar ràpid.',
      'quiet-dark': 'Pàgina fosca amb panells elevats. El mode fosc de BGA continua tenint prioritat.',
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
      'quiet-light': 'Gris frío para el día a día, con paneles blancos discretos.',
      'neutral-soft': 'Superficies de papel cálido para sesiones largas.',
      'focus-compact': 'Más denso, con bordes más claros para revisar rápido.',
      'quiet-dark': 'Página oscura con paneles elevados. El modo oscuro de BGA sigue teniendo prioridad.',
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
      'quiet-light': 'Gris froid du quotidien, avec panneaux blancs discrets.',
      'neutral-soft': 'Surfaces papier chaudes pour les longues sessions.',
      'focus-compact': 'Plus dense, avec des bords plus nets pour parcourir vite.',
      'quiet-dark': 'Page sombre avec panneaux surélevés. Le mode sombre de BGA reste prioritaire.',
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
      'quiet-light': 'Kühles Grau für den Alltag, mit ruhigen weißen Flächen.',
      'neutral-soft': 'Warme Papierflächen für längere Sitzungen.',
      'focus-compact': 'Dichter, mit klareren Kanten zum schnellen Prüfen.',
      'quiet-dark': 'Dunkle Seite mit angehobenen Flächen. Der dunkle BGA-Modus hat weiter Vorrang.',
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
      'quiet-light': 'Grigio freddo per tutti i giorni, con pannelli bianchi discreti.',
      'neutral-soft': 'Superfici di carta calda per sessioni lunghe.',
      'focus-compact': 'Più denso, con bordi più chiari per scorrere in fretta.',
      'quiet-dark': 'Pagina scura con pannelli in rilievo. La modalità scura di BGA resta prioritaria.',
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
      'quiet-light': 'Cinzento frio para o dia a dia, com painéis brancos discretos.',
      'neutral-soft': 'Superfícies de papel quente para sessões longas.',
      'focus-compact': 'Mais denso, com bordos mais claros para rever depressa.',
      'quiet-dark': 'Página escura com painéis elevados. O modo escuro do BGA continua a ter prioridade.',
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
