export default function Journal({ open, onClose, discoveries }) {
  if (!open) return null;

  return (
    <div className="journal-backdrop" onClick={onClose} role="presentation">
      <aside
        className="journal-drawer"
        onClick={(event) => event.stopPropagation()}
        aria-label="Дневник путешественника"
      >
        <button className="icon-button journal-close" onClick={onClose} aria-label="Закрыть дневник">
          ×
        </button>
        <p className="eyebrow">ЗАПИСИ ПУТЕШЕСТВЕННИКА</p>
        <h2>Дневник открытий</h2>
        <p className="journal-intro">
          Здесь будут собираться истории, образы и слова, которые ты встретишь в пути.
        </p>
        <div className="journal-rule" />
        {discoveries.length === 0 ? (
          <div className="journal-empty">
            <span>✧</span>
            <p>Пока здесь пусто.</p>
            <small>Выбери предание у озера, чтобы сделать первую запись.</small>
          </div>
        ) : (
          <div className="journal-entries">
            {discoveries.map((entry) => (
              <article className="journal-entry" key={entry.id}>
                <span>{entry.type}</span>
                <h3>{entry.title}</h3>
                <p>{entry.note}</p>
              </article>
            ))}
          </div>
        )}
        <p className="journal-footnote">
          Дневник — часть игрового прототипа. Исторические сведения будут снабжены источниками.
        </p>
      </aside>
    </div>
  );
}
