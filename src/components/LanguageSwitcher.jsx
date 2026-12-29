import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="language-control">
      <span className="sr-only">{t("language.label")}</span>
      <select
        className="language-select"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t("language.label")}
      >
        <option value="ru">{t("language.ru")}</option>
        <option value="en">{t("language.en")}</option>
        <option value="kpv">{t("language.kpv")}</option>
      </select>
    </label>
  );
}
