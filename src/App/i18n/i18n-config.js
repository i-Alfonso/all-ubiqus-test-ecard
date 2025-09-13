import enMessages from "../lang/en-US.json";
import esMessages from "../lang/es-ES.json";

// It will also be used as
// a fallback when there's a missing
// translation in another locale.
export const defaultLocale = "en-US";

// The locales our app supports.
export const locales = {
  // English translation message dictionary.
  "en-US": {
    label: "English",
    messages: enMessages,
  },
  // Spanish translation message dictionary.
  "es-ES": {
    label: "Español",
    messages: esMessages,
  },
};
