import { useEffect, useState } from "react";
import "./App.css";
import { worlds } from "./data/worldData.js";
import { useLanguage } from "./i18n/LanguageProvider.jsx";
import AnimalMark from "./components/AnimalMark.jsx";
import NightSky from "./components/NightSky.jsx";
import LakeScene from "./components/LakeScene.jsx";
import Journal from "./components/Journal.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import CreationJourney from "./components/CreationJourney.jsx";
import ThreeWorlds from "./components/ThreeWorlds.jsx";

const PROGRESS_STORAGE_KEY = "komi-world-progress";

function getInitialProgress() {
  const fallback = {
    selectedOrigin: null,
    unlockedWorlds: true,
    selectedWorld: "middle",
    discoveries: [],
  };

  if (typeof window === "undefined") return fallback;

  try {
    const saved = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? "null");
    if (!saved || typeof saved !== "object") return fallback;

    return {
      selectedOrigin: null,
      unlockedWorlds: true,
      selectedWorld: worlds.some((world) => world.id === saved.selectedWorld)
        ? saved.selectedWorld
        : "middle",
      discoveries: Array.isArray(saved.discoveries)
        ? saved.discoveries.filter((entry) =>
            entry &&
            typeof entry.id === "string" &&
            typeof entry.typeKey === "string" &&
            typeof entry.titleKey === "string" &&
            typeof entry.noteKey === "string"
          )
        : [],
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const { language, t } = useLanguage();
  const [progress, setProgress] = useState(getInitialProgress);
  const [journalOpen, setJournalOpen] = useState(false);
  const [voiceExpanded, setVoiceExpanded] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Progress remains available for the current session if storage is unavailable.
    }
  }, [progress]);

  const { selectedWorld, discoveries } = progress;

  function chooseWorld(world) {
    setProgress((current) => ({
      ...current,
      unlockedWorlds: true,
      selectedWorld: world.id,
      discoveries: current.discoveries.some((entry) => entry.id === `world-${world.id}`)
        ? current.discoveries
        : [
            ...current.discoveries,
            {
              id: `world-${world.id}`,
              typeKey: "journal.worldType",
              titleKey: world.titleKey,
              noteKey: "journal.worldNote",
            },
          ],
    }));
  }

  function recordExploration(point) {
    setProgress((current) => {
      const discoveryId = `exploration-${current.selectedWorld}-${point.id}`;
      if (current.discoveries.some((entry) => entry.id === discoveryId)) return current;

      return {
        ...current,
        discoveries: [
          ...current.discoveries,
          {
            id: discoveryId,
            typeKey: "journal.explorationType",
            titleKey: point.titleKey,
            noteKey: point.noteKey,
          },
        ],
      };
    });
  }



  return (
    <main className="adventure-shell">
      <header className="site-header">
        <a href="#beginning" className="header-brand">
          <span className="brand-spark">✳</span>
          <span>{t("hero.title")}</span>
        </a>
        <div className="header-chapter">{t("header.chapter")}</div>
        <div className="header-tools">
          <LanguageSwitcher />
          <button className="journal-trigger" onClick={() => setJournalOpen(true)}>
            <span className="journal-icon">▤</span>
            <span>{t("header.journal")}</span>
            <b>{discoveries.length}</b>
          </button>
        </div>
      </header>

      <NightSky />
      <CreationJourney />
      <LakeScene />
      <ThreeWorlds
        selectedWorld={selectedWorld}
        onSelectWorld={chooseWorld}
        onDiscover={recordExploration}
      />

      <section className="next-step section-wrap">
        <div className="next-step-ornament">✳</div>
        <p className="eyebrow">{t("next.eyebrow")}</p>
        <h2>{t("next.title.first")}<br /><em>{t("next.title.second")}</em></h2>
        <p>{t("next.description")}</p>
        <a href="#beginning" className="text-action">{t("next.back")} <span>↑</span></a>
      </section>

      <footer className="site-footer">
        <span>{t("hero.title").toLocaleUpperCase(language === "en" ? "en" : "ru")}</span>
        <span>{t("footer.prototype")}</span>
        <span>{t("footer.note")}</span>
      </footer>

      <Journal open={journalOpen} onClose={() => setJournalOpen(false)} discoveries={discoveries} />
    </main>
  );
}
