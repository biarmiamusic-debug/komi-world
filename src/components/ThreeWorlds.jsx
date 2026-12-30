import { useState } from "react";
import { worlds as worldList } from "../data/worldData.js";
import { explorationPoints } from "../data/explorationData.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import "../journey.css";

export default function ThreeWorlds({ selectedWorld, onSelectWorld, onDiscover }) {
  const { t } = useLanguage();
  const [activePoint, setActivePoint] = useState(null);
  const activeWorld = worldList.find((world) => world.id === selectedWorld) ?? worldList[0];
  const levelIndex = worldList.findIndex((world) => world.id === selectedWorld);
  const points = explorationPoints[selectedWorld] ?? [];

  function changeWorld(world) {
    setActivePoint(null);
    onSelectWorld(world);
  }

  function selectPoint(point) {
    setActivePoint(point.id);
    onDiscover(point);
  }

  return (
    <section className="three-worlds" id="three-worlds" aria-label={t("world.heading.description")}>
      <div className="world-camera">
        <div className="world-landscape" style={{ transform: "translateY(-" + (levelIndex * 100) + "vh)" }}>
          <div className="world-layer world-layer-upper">
            <span className="world-atmosphere" />
            <span className="world-layer-title">{t("world.upper.title")}</span>
          </div>
          <div className="world-layer world-layer-middle">
            <span className="world-forest forest-left" />
            <span className="world-forest forest-center" />
            <span className="world-forest forest-right" />
            <span className="world-river" />
            <span className="world-layer-title">{t("world.middle.title")}</span>
          </div>
          <div className="world-layer world-layer-lower">
            <span className="world-depth-glow" />
            <svg className="world-roots" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
              <path d="M720 0 C680 150 540 190 500 360 S360 520 250 700 M720 0 C760 140 900 200 940 360 S1080 520 1190 700 M720 0 C700 190 650 300 680 700 M720 0 C740 180 790 320 760 700 M720 0 C600 100 420 130 300 300 S180 500 80 650 M720 0 C840 100 1020 130 1140 300 S1260 500 1360 650" />
            </svg>
            <span className="world-layer-title">{t("world.lower.title")}</span>
          </div>
        </div>
        <div className="world-hotspots">
          {points.map((point, index) => (
            <button
              key={point.id}
              className={"world-hotspot hotspot-" + (index + 1) + (activePoint === point.id ? " is-active" : "")}
              onClick={() => selectPoint(point)}
              aria-pressed={activePoint === point.id}
              aria-label={t(point.titleKey)}
            >✧</button>
          ))}
        </div>
        <div className="world-switcher" aria-label={t("world.switcher")}>
          {worldList.map((world) => (
            <button
              key={world.id}
              className={"world-switch world-switch-" + world.id + (selectedWorld === world.id ? " is-selected" : "")}
              onClick={() => changeWorld(world)}
              aria-pressed={selectedWorld === world.id}
            >{t(world.titleKey)}</button>
          ))}
        </div>
      </div>
      <div className="world-information" aria-live="polite">
        <div>
          <p className="eyebrow">{t("explore.point.label")}</p>
          <h2>{activePoint ? t(activePoint.titleKey) : t(activeWorld.titleKey)}</h2>
          <p>{activePoint ? t(activePoint.descriptionKey) : t(activeWorld.descriptionKey)}</p>
        </div>
        <span>{activePoint ? t("explore.point.journalHint") : t("world.note")}</span>
      </div>
    </section>
  );
}