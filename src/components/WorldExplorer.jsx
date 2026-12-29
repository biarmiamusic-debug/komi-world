import { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import { explorationPoints } from "../data/explorationData.js";

export default function WorldExplorer({ worldId, onDiscover }) {
  const { t } = useLanguage();
  const points = explorationPoints[worldId] ?? [];
  const [selection, setSelection] = useState(() => ({
    worldId,
    pointId: explorationPoints[worldId]?.[0]?.id ?? null,
  }));

  const selectedPointId = selection.worldId === worldId
    ? selection.pointId
    : points[0]?.id ?? null;
  const activePoint = points.find((point) => point.id === selectedPointId) ?? points[0];

  function openPoint(point) {
    setSelection({ worldId, pointId: point.id });
    onDiscover(point);
  }

  if (!activePoint) return null;

  return (
    <section className="world-explorer" aria-labelledby="explorer-title">
      <div className="explorer-heading">
        <div>
          <p className="eyebrow">{t("explore.scene.eyebrow")}</p>
          <h3 id="explorer-title">{t(`explore.${worldId}.sceneTitle`)}</h3>
        </div>
        <p>{t("explore.scene.intro")}</p>
      </div>

      <div className="explorer-layout">
        <div className={`explorer-landscape explorer-landscape-${worldId}`}>
          <div className="explorer-scenery" aria-hidden="true">
            <span className="scenery-glow" />
            <span className="scenery-shape scenery-shape-one" />
            <span className="scenery-shape scenery-shape-two" />
            <span className="scenery-shape scenery-shape-three" />
            <span className="scenery-line scenery-line-one" />
            <span className="scenery-line scenery-line-two" />
          </div>
          {points.map((point, index) => (
            <button
              key={point.id}
              className={`explorer-marker explorer-marker-${index + 1} ${selectedPointId === point.id ? "explorer-marker-active" : ""}`}
              onClick={() => openPoint(point)}
              aria-pressed={selectedPointId === point.id}
              aria-label={t(point.titleKey)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true">✧</i>
            </button>
          ))}
          <p className="explorer-landscape-caption">{t("explore.scene.select")}</p>
        </div>

        <div className="explorer-detail" aria-live="polite">
          <p className="eyebrow">{t("explore.point.label")}</p>
          <span className="explorer-detail-number">
            {String(points.findIndex((point) => point.id === activePoint.id) + 1).padStart(2, "0")}
          </span>
          <h4>{t(activePoint.titleKey)}</h4>
          <p>{t(activePoint.descriptionKey)}</p>
          <div className="explorer-detail-foot">
            <span>{t("explore.point.journalHint")}</span>
            <span className="explorer-journal-mark">▤</span>
          </div>
        </div>
      </div>
    </section>
  );
}
