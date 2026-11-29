import { createContext, useContext, useReducer, useCallback, useMemo } from "react";

const translations = {
  fr: { greeting: "Bonjour !", button_text: "Changer la langue" },
  en: { greeting: "Hello!", button_text: "Change language" },
};

function localeReducer(state, action) {
  switch (action.type) {
    case "SET_LANGUAGE":
      return { ...state, lang: action.payload };
    default:
      return state;
  }
}

const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [state, dispatch] = useReducer(localeReducer, { lang: "fr" });

  const setLanguage = useCallback((lang) => {
    dispatch({ type: "SET_LANGUAGE", payload: lang });
  }, []);

  const t = useCallback((key) => translations[state.lang][key], [state.lang]);

  const value = useMemo(
    () => ({ lang: state.lang, setLanguage, t }),
    [state.lang, setLanguage, t]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale doit être utilisé dans un LocaleProvider");
  }
  return context;
}