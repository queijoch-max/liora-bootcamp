import { useLocale } from "../contexts/LocaleContext";

export default function LanguageSwitcher() {
  const { lang, setLanguage, t } = useLocale();

  const toggleLanguage = () => {
    setLanguage(lang === "fr" ? "en" : "fr");
  };

  return (
    <button onClick={toggleLanguage}>
      {t("button_text")} ({lang.toUpperCase()})
    </button>
  );
}