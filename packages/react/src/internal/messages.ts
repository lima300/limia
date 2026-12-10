import { useLocale } from "react-aria";

/**
 * Text the components show or announce on their own. Apps set the language
 * with <LimiaProvider locale="pt-BR">; anything else falls back to English.
 */
const en = {
  optional: "(optional)",
  showPassword: "Show password",
  hidePassword: "Hide password",
  opensInNewTab: "(opens in a new tab)",
  close: "Close",
  loading: "Loading",
  characterCount: (count: number, max: number) => `${count} of ${max} characters`,
};

export type Messages = typeof en;

const ptBR: Messages = {
  optional: "(opcional)",
  showPassword: "Mostrar senha",
  hidePassword: "Ocultar senha",
  opensInNewTab: "(abre em nova aba)",
  close: "Fechar",
  loading: "Carregando",
  characterCount: (count, max) => `${count} de ${max} caracteres`,
};

export function messagesFor(locale: string): Messages {
  return locale.toLowerCase().startsWith("pt") ? ptBR : en;
}

export function useMessages(): Messages {
  return messagesFor(useLocale().locale);
}
