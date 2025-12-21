const LANGUAGE_STORAGE_KEY = "hl_lang";
const SUPPORTED_LANGUAGES = ["en", "es"];

const getTranslation = (lang, key) => {
  if (!translations[lang]) {
    return "";
  }

  return key.split(".").reduce((result, part) => {
    if (!result || typeof result !== "object") {
      return "";
    }
    return result[part];
  }, translations[lang]);
};

const detectLanguage = () => {
  const browserLanguage = navigator.languages?.[0] || navigator.language || "en";
  return browserLanguage.toLowerCase().startsWith("es") ? "es" : "en";
};

const getLanguage = () => {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (SUPPORTED_LANGUAGES.includes(stored)) {
    return stored;
  }
  return detectLanguage();
};

const setLanguage = (lang) => {
  const normalized = SUPPORTED_LANGUAGES.includes(lang) ? lang : "en";
  localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
  document.documentElement.setAttribute("lang", normalized);
  applyTranslations(normalized);
  updateToggleState(normalized);
};

const applyTranslations = (lang) => {
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((element) => {
    const key = element.dataset.i18n;
    const translation = getTranslation(lang, key);
    if (!translation) {
      return;
    }

    const attr = element.dataset.i18nAttr;
    if (attr) {
      if (attr === "text") {
        element.textContent = translation;
      } else {
        element.setAttribute(attr, translation);
      }
      return;
    }

    element.textContent = translation;
  });
};

const updateToggleState = (lang) => {
  document.querySelectorAll(".lang-toggle__btn").forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
};

const wireLanguageToggle = () => {
  document.querySelectorAll(".lang-toggle__btn").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const initialLanguage = getLanguage();
  setLanguage(initialLanguage);
  wireLanguageToggle();
});
