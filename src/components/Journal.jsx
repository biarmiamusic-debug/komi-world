import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function Journal({ open, onClose, discoveries }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="journal-backdrop" onClick={onClose} role="presentation">
      <aside
        ref={dialogRef}
        className="journal-drawer"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="journal-title"
        aria-label={t("journal.aria")}
        tabIndex="-1"
      >
        <button
          ref={closeButtonRef}
          className="icon-button journal-close"
          onClick={onClose}
          aria-label={t("journal.close")}
        >
          ×
        </button>
        <p className="eyebrow">{t("journal.eyebrow")}</p>
        <h2 id="journal-title">{t("journal.title")}</h2>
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
