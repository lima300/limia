import type { ReactNode } from "react";
import { I18nProvider } from "react-aria";

export interface LimiaProviderProps {
  /** BCP 47 locale for built-in text and React Aria behavior, such as "pt-BR". Defaults to the browser's language. */
  locale?: string;
  children: ReactNode;
}

/** Sets the language of the components' own text (for example "optional", "Close"). */
export function LimiaProvider({ locale, children }: LimiaProviderProps) {
  return locale ? <I18nProvider locale={locale}>{children}</I18nProvider> : <I18nProvider>{children}</I18nProvider>;
}
