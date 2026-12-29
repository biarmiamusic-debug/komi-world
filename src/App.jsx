import { useState } from "react";
import "./App.css";
import { originStories, worlds } from "./data/worldData.js";
import AnimalMark from "./components/AnimalMark.jsx";
import NightSky from "./components/NightSky.jsx";
import LakeScene from "./components/LakeScene.jsx";
import Journal from "./components/Journal.jsx";

export default function App() {
  const [selectedOrigin, setSelectedOrigin] = useState(null);
  const [unlockedWorlds, setUnlockedWorlds] = useState(false);
  const [selectedWorld, setSelectedWorld] = useState("middle");
  const [journalOpen, setJournalOpen] = useState(false);
  const [voiceExpanded, setVoiceExpanded] = useState(false);
  const [discoveries, setDiscoveries] = useState([]);

  const activeOrigin = originStories.find((story) => story.id === selectedOrigin);
  const activeWorld = worlds.find((world) => world.id === selectedWorld);

  function chooseOrigin(story) {
    setSelectedOrigin(story.id);
    setDiscoveries((current) => {
      if (current.some((entry) => entry.id === story.id)) return current;
      return [
        ...current,
        {
          id: story.id,
          type: "Предание · пролог",
          title: story.title,
          note: "Открыта первая запись. Содержание будет дополнено после проверки коми-зырянских источников.",
        },
      ];
    });
  }

  function enterWorlds() {
    setUnlockedWorlds(true);
    window.setTimeout(() => {
      document.getElementById("three-worlds")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  return (
    <main className="adventure-shell">
      <header className="site-header">
        <a href="#beginning" className="header-brand">
          <span className="brand-spark">✳</span>
          <span>МИР КОМИ</span>
        </a>
        <div className="header-chapter">ПРОЛОГ <span>·</span> У ОЗЕРА</div>
        <button className="journal-trigger" onClick={() => setJournalOpen(true)}>
          <span className="journal-icon">▤</span>
          <span>Дневник</span>
          <b>{discoveries.length}</b>
        </button>
      </header>

      <NightSky />
      <LakeScene />

      <section className="lake-narrative section-wrap">
        <div className="section-index"><span>ПРОЛОГ</span><i /> <span>01 / 04</span></div>
        <div className="narrative-grid">
          <div className="narrative-heading">
            <p className="eyebrow">ПЕРВОЕ МЕСТО · ПЕРВАЯ ИСТОРИЯ</p>
            <h2>Там, где<br /><em>начинается мир</em></h2>
          </div>
          <div className="lake-voice-card">
            <div className="voice-mark">≈</div>
            <p className="voice-label">ГОЛОС ОЗЕРА</p>
            <blockquote>
              «Ты пришёл в мир, где уже шумят леса, текут реки и горит свет в человеческих домах. Но всегда ли всё было таким?»
            </blockquote>
            {voiceExpanded && (
              <p className="voice-continuation">
                «Люди, жившие на этой земле, рассказывали разные истории о начале мира. Одни вспоминали птиц над первозданной водой, другие — силы, из столкновения или союза которых возникало всё сущее. Присядь у берега. Послушаем эти истории».
              </p>
            )}
            <button className="text-action" onClick={() => setVoiceExpanded((value) => !value)}>
              {voiceExpanded ? "Свернуть рассказ" : "Прислушаться к озеру"}
              <span aria-hidden="true">{voiceExpanded ? "−" : "↗"}</span>
            </button>
          </div>
        </div>

        <div className="intro-divider">
          <span />
          <p>У каждого начала есть своя история</p>
          <span />
        </div>

        <div className="origin-intro">
          <p className="eyebrow">ТРИ ДОРОГИ К ОДНОМУ ВОПРОСУ</p>
          <h2>Как появился мир?</h2>
          <p>
            Выбери предание, с которого начнётся твоё знакомство с коми-зырянскими представлениями о сотворении мира.
          </p>
          <small className="research-note">
            Это демонстрационные темы. Конкретные версии, формулировки и географию записи мы уточним по этнографическим источникам.
          </small>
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
                <span className="origin-eyebrow">{story.eyebrow}</span>
                <strong>{story.title}</strong>
                <span className="origin-prompt">{story.prompt}</span>
              </span>
              <span className="origin-card-arrow">↗</span>
            </button>
          ))}
        </div>

        {activeOrigin && (
          <div className="origin-detail" aria-live="polite">
            <div className="detail-heading">
              <div>
                <p className="eyebrow">ТЫ ВЫБРАЛ ПРЕДАНИЕ {activeOrigin.number}</p>
                <h3>{activeOrigin.title}</h3>
              </div>
              <span className="detail-seal">✳</span>
            </div>
            <p>{activeOrigin.description}</p>
            <div className="detail-bottom">
              <span>ЗАПИСЬ ДОБАВЛЕНА В ДНЕВНИК</span>
              <button className="primary-action" onClick={enterWorlds}>
                Увидеть устройство мира <span>→</span>
              </button>
            </div>
          </div>
        )}
      </section>

      <section className={`cosmos-section ${unlockedWorlds ? "cosmos-unlocked" : "cosmos-locked"}`} id="three-worlds">
        <div className="cosmos-background" />
        <div className="section-wrap cosmos-content">
          <div className="section-index"><span>ГЛАВА I</span><i /><span>02 / 04</span></div>
          {!unlockedWorlds ? (
            <div className="locked-message">
              <span className="lock-star">✧</span>
              <p className="eyebrow">ДАЛЬШЕ — ЗА ПОВЕРХНОСТЬЮ ВОДЫ</p>
              <h2>Мир ещё не открылся</h2>
              <p>Сначала выбери одно из преданий у озера.</p>
              <a href="#lake" className="text-action">Вернуться к озеру <span>↑</span></a>
            </div>
          ) : (
            <>
              <div className="cosmos-heading">
                <p className="eyebrow">МИРОЗДАНИЕ И МИРОПРЕДСТАВЛЕНИЕ</p>
                <h2>Три мира.<br /><em>Одна вселенная.</em></h2>
                <p className="cosmos-lead">
                  Перед путешественником раскрывается образ многоуровневого мира. Выбери один из его уровней, чтобы начать исследование.
                </p>
              </div>

              <div className="world-tree-layout">
                <div className="world-tree-art" aria-label="Схематическое изображение трёх уровней мира">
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
                  <div className="tree-label label-top">НЕБО</div>
                  <div className="tree-label label-middle">ЗЕМЛЯ</div>
                  <div className="tree-label label-bottom">ГЛУБИНА</div>
                </div>

                <div className="world-selector">
                  {worlds.map((world, index) => (
                    <button
                      key={world.id}
                      className={`world-choice world-${world.accent} ${selectedWorld === world.id ? "world-choice-active" : ""}`}
                      onClick={() => {
                        setSelectedWorld(world.id);
                        setDiscoveries((current) => current.some((entry) => entry.id === `world-${world.id}`) ? current : [
                          ...current,
                          { id: `world-${world.id}`, type: "Мир · исследование", title: world.title, note: "Открыт уровень мироздания. Его содержание будет дополнено историческими и этнографическими материалами." },
                        ]);
                      }}
                    >
                      <span className="world-choice-number">0{index + 1}</span>
                      <span className="world-choice-copy">
                        <strong>{world.title}</strong>
                        <small>{world.subtitle}</small>
                      </span>
                      <span className="world-choice-mark">✧</span>
                    </button>
                  ))}
                  <div className="world-detail" aria-live="polite">
                    <p className="eyebrow">ТЫ СМОТРИШЬ НА</p>
                    <h3>{activeWorld.title}</h3>
                    <p>{activeWorld.description}</p>
                  </div>
                </div>
              </div>
              <div className="cosmos-footnote">
                <AnimalMark type="elk" />
                <p>
                  Звериные образы здесь — декоративные эскизы, вдохновлённые пластическим языком древнего искусства Прикамья. Это не копии музейных предметов и не доказательство прямого соответствия каждого образа отдельному миру.
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="next-step section-wrap">
        <div className="next-step-ornament">✳</div>
        <p className="eyebrow">ПУТЕШЕСТВИЕ ТОЛЬКО НАЧИНАЕТСЯ</p>
        <h2>За каждым образом<br /><em>скрывается история</em></h2>
        <p>
          Дальше нас ждут духи и легенды, тайны нижнего мира, песни, слова и жизнь людей. Этот путь мы будем открывать постепенно.
        </p>
        <a href="#beginning" className="text-action">Вернуться к началу <span>↑</span></a>
      </section>

      <footer className="site-footer">
        <span>МИР КОМИ</span>
        <span>ПРОТОТИП · ПЕРВАЯ ГЛАВА</span>
        <span>СЕВЕР ХРАНИТ ИСТОРИИ</span>
      </footer>

      <Journal open={journalOpen} onClose={() => setJournalOpen(false)} discoveries={discoveries} />
    </main>
  );
}
