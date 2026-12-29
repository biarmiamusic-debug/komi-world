import { useEffect, useState } from "react";
import "./App.css";
import { originStories, worlds } from "./data/worldData.js";
import { useLanguage } from "./i18n/LanguageProvider.jsx";
import AnimalMark from "./components/AnimalMark.jsx";
import NightSky from "./components/NightSky.jsx";
import LakeScene from "./components/LakeScene.jsx";
import Journal from "./components/Journal.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import WorldExplorer from "./components/WorldExplorer.jsx";

const PROGRESS_STORAGE_KEY = "komi-world-progress";

function getInitialProgress() {
  const fallback = {
    selectedOrigin: null,
    unlockedWorlds: false,
    selectedWorld: "middle",
    discoveries: [],
  };

  if (typeof window === "undefined") return fallback;

  try {
    const saved = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? "null");
    if (!saved || typeof saved !== "object") return fallback;

    return {
      selectedOrigin: originStories.some((story) => story.id === saved.selectedOrigin)
        ? saved.selectedOrigin
        : null,
      unlockedWorlds: saved.unlockedWorlds === true,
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

  const { selectedOrigin, unlockedWorlds, selectedWorld, discoveries } = progress;
  const activeOrigin = originStories.find((story) => story.id === selectedOrigin);
  const activeWorld = worlds.find((world) => world.id === selectedWorld) ?? worlds[0];

  function chooseOrigin(story) {
    setProgress((current) => ({
      ...current,
      selectedOrigin: story.id,
      discoveries: current.discoveries.some((entry) => entry.id === story.id)
        ? current.discoveries
        : [
            ...current.discoveries,
            {
              id: story.id,
              typeKey: "journal.originType",
              titleKey: story.titleKey,
              noteKey: "journal.originNote",
            },
          ],
    }));
  }

  function chooseWorld(world) {
    setProgress((current) => ({
      ...current,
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

  function enterWorlds() {
    setProgress((current) => ({ ...current, unlockedWorlds: true }));
    window.setTimeout(() => {
      document.getElementById("three-worlds")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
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
      <LakeScene />

      <section className="lake-narrative section-wrap">
        <div className="section-index"><span>{t("chapter.prologue")}</span><i /><span>01 / 04</span></div>
        {language === "kpv" && <div className="translation-note" role="status">{t("language.kpvNotice")}</div>}
        <div className="narrative-grid">
          <div className="narrative-heading">
            <p className="eyebrow">{t("narrative.eyebrow")}</p>
            <h2>{t("narrative.title.first")}<br /><em>{t("narrative.title.second")}</em></h2>
          </div>
          <div className="lake-voice-card">
            <div className="voice-mark">≈</div>
            <p className="voice-label">{t("voice.label")}</p>
            <blockquote>{t("voice.quote")}</blockquote>
            {voiceExpanded && <p className="voice-continuation">{t("voice.continuation")}</p>}
            <button className="text-action" onClick={() => setVoiceExpanded((value) => !value)}>
              {voiceExpanded ? t("voice.collapse") : t("voice.listen")}
              <span aria-hidden="true">{voiceExpanded ? "−" : "↗"}</span>
            </button>
          </div>
        </div>

        <div className="intro-divider">
          <span />
          <p>{t("divider.beginning")}</p>
          <span />
        </div>

        <div className="origin-intro">
          <p className="eyebrow">{t("origin.eyebrow")}</p>
          <h2>{t("origin.title")}</h2>
          <p>{t("origin.description")}</p>
          <small className="research-note">{t("origin.researchNote")}</small>
        </div>

        <div className="origin-cards">
          {originStories.map((story) => (
            <button
              key={story.id}
              className={`origin-card ${selectedOrigin === story.id ? "origin-card-selected" : ""}`}
              onClick={() => chooseOrigin(story)}
              aria-pressed={selectedOrigin === story.id}
            >
              <span className="origin-card-number">{story.number}</span>
              <span className={`origin-art origin-art-${story.image}`}>
                {story.image === "bird" ? <AnimalMark type="bird" /> : null}
                {story.image === "duality" ? <><AnimalMark type="bear" /><AnimalMark type="lizard" /></> : null}
                {story.image === "earth" ? <div className="earth-symbol"><span /><span /><span /></div> : null}
              </span>
              <span className="origin-card-copy">
                <span className="origin-eyebrow">{t(story.eyebrowKey)}</span>
                <strong>{t(story.titleKey)}</strong>
                <span className="origin-prompt">{t(story.promptKey)}</span>
              </span>
              <span className="origin-card-arrow">↗</span>
            </button>
          ))}
        </div>

        {activeOrigin && (
          <div className="origin-detail" aria-live="polite">
            <div className="detail-heading">
              <div>
                <p className="eyebrow">{t("origin.selected")} {activeOrigin.number}</p>
                <h3>{t(activeOrigin.titleKey)}</h3>
              </div>
              <span className="detail-seal">✳</span>
            </div>
            <p>{t(activeOrigin.descriptionKey)}</p>
            <div className="detail-bottom">
              <span>{t("origin.added")}</span>
              <button className="primary-action" onClick={enterWorlds}>
                {t("origin.continue")} <span>→</span>
              </button>
            </div>
          </div>
        )}
      </section>

      <section className={`cosmos-section ${unlockedWorlds ? "cosmos-unlocked" : "cosmos-locked"}`} id="three-worlds">
        <div className="cosmos-background" />
        <div className="section-wrap cosmos-content">
          <div className="section-index"><span>{t("chapter.one")}</span><i /><span>02 / 04</span></div>
          {!unlockedWorlds ? (
            <div className="locked-message">
              <span className="lock-star">✧</span>
              <p className="eyebrow">{t("world.locked.eyebrow")}</p>
              <h2>{t("world.locked.title")}</h2>
              <p>{t("world.locked.description")}</p>
              <a href="#lake" className="text-action">{t("world.locked.back")} <span>↑</span></a>
            </div>
          ) : (
            <>
              <div className="cosmos-heading">
                <p className="eyebrow">{t("world.heading.eyebrow")}</p>
                <h2>{t("world.heading.first")}<br /><em>{t("world.heading.second")}</em></h2>
                <p className="cosmos-lead">{t("world.heading.description")}</p>
              </div>

              <div className="world-tree-layout">
                <div className="world-tree-art" role="img" aria-label={t("world.tree.alt")}>
                  <div className="tree-orbit orbit-top" />
                  <div className="tree-orbit orbit-middle" />
                  <div className="tree-orbit orbit-bottom" />
                  <div className="world-tree-trunk" />
                  <div className="tree-branches branch-one" />
                  <div className="tree-branches branch-two" />
                  <div className="tree-root root-one" />
                  <div className="tree-root root-two" />
                  <div className="tree-root root-three" />
                  <div className="tree-node node-top"><AnimalMark type="bird" /></div>
                  <div className="tree-node node-middle"><AnimalMark type="elk" /></div>
                  <div className="tree-node node-bottom"><AnimalMark type="lizard" /></div>
                  <div className="tree-label label-top">{t("world.tree.sky")}</div>
                  <div className="tree-label label-middle">{t("world.tree.earth")}</div>
                  <div className="tree-label label-bottom">{t("world.tree.depth")}</div>
                </div>

                <div className="world-selector">
                  {worlds.map((world, index) => (
                    <button
                      key={world.id}
                      className={`world-choice world-${world.accent} ${selectedWorld === world.id ? "world-choice-active" : ""}`}
                      onClick={() => chooseWorld(world)}
                    >
                      <span className="world-choice-number">0{index + 1}</span>
                      <span className="world-choice-copy">
                        <strong>{t(world.titleKey)}</strong>
                        <small>{t(world.subtitleKey)}</small>
                      </span>
                      <span className="world-choice-mark">✧</span>
                    </button>
                  ))}
                  <div className="world-detail" aria-live="polite">
                    <p className="eyebrow">{t("world.detail.eyebrow")}</p>
                    <h3>{t(activeWorld.titleKey)}</h3>
                    <p>{t(activeWorld.descriptionKey)}</p>
                  </div>
                </div>
              </div>
              <WorldExplorer worldId={selectedWorld} onDiscover={recordExploration} />
              <div className="cosmos-footnote">
                <AnimalMark type="elk" />
                <p>{t("world.note")}</p>
              </div>
            </>
          )}
        </div>
      </section>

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
