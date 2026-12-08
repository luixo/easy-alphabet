import { createI18nContext, getBackendClient, getDomain } from "@oxiul/i18n";

/* oxlint-disable import/no-relative-parent-imports */
import type defaultEn from "../../public/locales/en/default.json";
import type defaultKa from "../../public/locales/ka/default.json";
import type defaultRu from "../../public/locales/ru/default.json";
/* oxlint-enable import/no-relative-parent-imports */

export type { Language } from "@oxiul/i18n";

declare module "@oxiul/i18n" {
	// oxlint-disable-next-line typescript/consistent-type-definitions
	interface Register {
		canonicalResource: { default: typeof defaultEn };
		resources: [{ default: typeof defaultKa }, { default: typeof defaultRu }];
		languages: ["en", "ka", "ru"];
		baseLanguage: "en";
		defaultNamespace: "default";
	}
}

export const domain = getDomain({
	baseLanguage: "en",
	defaultNamespace: "default",
	languages: { en: true, ka: true, ru: true },
	namespaces: { default: true },
});

export const { baseLanguage } = domain;

export const languageStorageKey = "easy-alphabet-language";

const getStoredLanguage = () => {
	try {
		const stored: unknown = JSON.parse(
			localStorage.getItem(languageStorageKey) ?? "null",
		);
		if (typeof stored === "string" && domain.isLanguage(stored)) {
			return stored;
		}
	} catch {
		return baseLanguage;
	}
	return baseLanguage;
};

export const i18n = createI18nContext({
	backend: getBackendClient(
		"/",
		({ language, namespace }) => `locales/${language}/${namespace}.json`,
	),
	domain,
	initialLanguage: getStoredLanguage(),
});
