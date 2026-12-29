import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function Journal({ open, onClose, discoveries }) {
  const { t } = useLanguage();

  if (!open) return null;

  return (
    <div className="journal-backdrop" onClick={onClose} role="presentation">
      <aside
        className="journal-drawer"
        onClick={(event) => event.stopPropagation()}
        aria-label={t("journal.aria")}
      >
        <button className="icon-button journal-close" onClick={onClose} aria-label={t("journal.close")}>
          ×
        </button>
        <p className="eyebrow">{t("journal.eyebrow")}</p>
        <h2>{t("journal.title")}</h2>
        <p className="journal-intro">{t("journal.intro")}</p>
        <div className="journal-rule" />
        {discoveries.length === 0 ? (
          <div className="journal-empty">
            <span>✧</span>
            <p>{t("journal.empty.title")}</p>
            <small>{t("journal.empty.description")}</small>
          </div>
        ) : (
          <div className="journal-entries">
            {discoveries.map((entry) => (
              <article className="journal-entry" key={entry.id}>
                <span>{t(entry.typeKey)}</span>
                <h3>{t(entry.titleKey)}</h3>
                <p>{t(entry.noteKey)}</p>
              </article>
            ))}
          </div>
        )}
        <p className="journal-footnote">{t("journal.footnote")}</p>
      </aside>
    </div>
  );
}
