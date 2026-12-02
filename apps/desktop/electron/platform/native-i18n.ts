import { app } from "electron";
import { matchSystemLocale, type AppLocale } from "../../contracts/i18n/catalog";
import { translatorFor, type Translate } from "../../contracts/i18n/translate";

let locale: AppLocale | undefined;

/** Renderer preferences remain the persistence owner; native surfaces follow the resolved locale. */
export function setNativeLocale(next: AppLocale): void {
  locale = next;
}

export const nativeTranslate: Translate = (key, params) => {
  const resolved = locale ?? matchSystemLocale(app.getLocale()) ?? "en";
  return translatorFor(resolved)(key, params);
};
