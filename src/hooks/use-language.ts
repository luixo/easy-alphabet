import { useLocalStorage } from "usehooks-ts";

import { baseLanguage, languageStorageKey } from "~/utils/i18n";
import type { Language } from "~/utils/i18n";

export const useLanguage = () =>
	useLocalStorage<Language>(languageStorageKey, baseLanguage);
