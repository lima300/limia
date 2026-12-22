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
  commands: "Commands",
  searchCommands: "Search commands",
  noCommands: (query: string) => `No commands match "${query}".`,
  commandCount: (count: number) => (count === 1 ? "1 command" : `${count} commands`),
  commandHints: { move: "move", run: "run", close: "close" },
  noOptions: (query: string) => (query ? `No options match "${query}".` : "No options."),
  notifications: "Notifications",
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
  commands: "Comandos",
  searchCommands: "Buscar comandos",
  noCommands: (query) => `Nenhum comando corresponde a "${query}".`,
  commandCount: (count) => (count === 1 ? "1 comando" : `${count} comandos`),
  commandHints: { move: "mover", run: "executar", close: "fechar" },
  noOptions: (query) => (query ? `Nenhuma opção corresponde a "${query}".` : "Nenhuma opção."),
  notifications: "Notificações",
};

export function messagesFor(locale: string): Messages {
  return locale.toLowerCase().startsWith("pt") ? ptBR : en;
}

export function useMessages(): Messages {
  return messagesFor(useLocale().locale);
}
