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
    if (!translation || translation.length === 0) {
      return;
    }

    // Array values (hours, fees) render as one <li> per entry inside a <ul>/<ol>.
    if (Array.isArray(translation)) {
      element.replaceChildren(
        ...translation.map((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        })
      );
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

  // Attributes translated alongside an element's own text, e.g.
  // data-i18n-aria-label="contact.callAria" or data-i18n-alt="elena.photoAlt".
  ["aria-label", "alt"].forEach((attr) => {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((element) => {
      const translation = getTranslation(lang, element.getAttribute(`data-i18n-${attr}`));
      if (translation) {
        element.setAttribute(attr, translation);
      }
    });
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

const wireNavToggle = () => {
  const toggleButton = document.querySelector(".nav-toggle");
  if (!toggleButton) {
    return;
  }

  const menuId = toggleButton.getAttribute("aria-controls");
  const navMenu = menuId ? document.getElementById(menuId) : null;
  if (!navMenu) {
    return;
  }

  const mobileQuery = window.matchMedia("(max-width: 1119px)");

  const setMenuState = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  };

  const closeMenu = () => setMenuState(false);
  const toggleMenu = () => setMenuState(!navMenu.classList.contains("is-open"));

  toggleButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileQuery.matches) {
        closeMenu();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!mobileQuery.matches) {
      return;
    }

    if (!navMenu.contains(event.target) && !toggleButton.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  const handleViewportChange = (event) => {
    if (!event.matches) {
      closeMenu();
    }
  };

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", handleViewportChange);
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(handleViewportChange);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const initialLanguage = getLanguage();
  setLanguage(initialLanguage);
  wireLanguageToggle();
  wireNavToggle();
});
