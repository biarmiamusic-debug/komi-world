import { useState } from "react";
import "./App.css";

const originStories = [
  {
    id: "bird",
    number: "I",
    title: "Птица и первозданная вода",
    eyebrow: "Один из сюжетов для исследования",
    description:
      "В центре этого образа — птица и безбрежная вода. В разных северных космогонических преданиях мотив добывания земли из первозданной воды получает разные воплощения. Для версии о коми-зырянской традиции мы отдельно проверим запись, местность и источник.",
    image: "bird",
    prompt: "Что скрывается под гладью воды?",
  },
  {
    id: "two-forces",
    number: "II",
    title: "Два начала",
    eyebrow: "Тема для сопоставления преданий",
    description:
      "В некоторых рассказах о возникновении мира действуют два начала, чьи отношения определяют устройство нового мира. Здесь мы исследуем конкретные коми-зырянские варианты, не сводя их заранее к простой борьбе добра и зла.",
    image: "duality",
    prompt: "Может ли мир родиться из противостояния?",
  },
  {
    id: "earth",
    number: "III",
    title: "Как появилась земля",
    eyebrow: "Мотивы сотворения мира",
    description:
      "Земля, вода, небо и живые существа появляются не сразу. Мы соберём варианты рассказов о возникновении суши и устройства мира, указывая, где и кем они были записаны.",
    image: "earth",
    prompt: "Когда вода уступила место земле?",
  },
];

const worlds = [
  {
    id: "upper",
    title: "Верхний мир",
    subtitle: "Небо и то, что над нами",
    description:
      "Здесь начинается исследование небесного пространства, светил, птиц и образов, связанных с верхом мироздания. Конкретные персонажи и значения будем раскрывать по коми-зырянским источникам.",
    symbol: "bird",
    accent: "sky",
  },
  {
    id: "middle",
    title: "Средний мир",
    subtitle: "Земля, где живут люди",
    description:
      "Леса, реки, животные, поселения и люди. Здесь мифологические представления соседствуют с историей, языком, промыслами, ремёслами, песнями и повседневной жизнью.",
    symbol: "elk",
    accent: "earth",
  },
  {
    id: "lower",
    title: "Нижний мир",
    subtitle: "Глубина и иной мир",
    description:
      "Отправимся исследовать представления о нижнем пространстве, душе, смерти и загробном пути. Мы не будем изображать его просто как царство зла: важны конкретные сюжеты и то, как они различаются.",
    symbol: "lizard",
    accent: "deep",
  },
];

function AnimalMark({ type = "elk", className = "" }) {
  // Декоративные эскизы для прототипа, не копии исторических предметов.
  const common = {
    className: `animal-mark ${className}`,
    viewBox: "0 0 160 110",
    role: "img",
    "aria-label": "Декоративный эскиз в духе древнего звериного искусства",
  };

  if (type === "bird") {
    return (
      <svg {...common}>
        <path d="M18 68 C38 34 63 30 82 48 C98 32 120 31 143 46 C124 46 113 54 105 65 C91 52 79 56 67 71 C49 62 35 65 18 68Z" />
        <path d="M78 47 C76 31 79 20 92 13 C91 26 99 31 108 31 C99 39 90 44 78 47Z" />
        <path d="M108 31 L135 24 L116 40Z" />
        <circle cx="95" cy="31" r="2.8" className="animal-eye" />
        <path d="M49 65 L39 87 M65 69 L62 89" className="animal-detail" />
      </svg>
    );
  }

  if (type === "lizard") {
    return (
      <svg {...common}>
        <path d="M13 56 C31 37 53 37 72 47 C90 35 113 37 133 52 L150 43 L143 61 L151 72 L130 65 C112 78 91 77 72 66 C52 81 32 78 13 56Z" />
        <path d="M72 47 L63 25 L81 39 L93 20 L99 43 M72 66 L60 88 L83 72 L100 92 L99 70" className="animal-detail" />
        <circle cx="124" cy="53" r="3" className="animal-eye" />
      </svg>
    );
  }

  if (type === "bear") {
    return (
      <svg {...common}>
        <path d="M25 65 C25 46 41 35 63 37 L72 24 L85 37 C108 34 127 45 130 62 L119 75 L39 75Z" />
        <path d="M42 42 L34 25 L55 36 M105 39 L121 24 L122 47" className="animal-detail" />
        <path d="M47 73 L43 91 M109 73 L115 91" className="animal-detail" />
        <circle cx="112" cy="49" r="3" className="animal-eye" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M18 75 C25 51 46 39 71 43 C91 27 119 35 128 54 L145 47 L137 65 L146 77 L125 70 C112 84 89 84 72 72 C52 85 30 85 18 75Z" />
      <path d="M59 46 L45 17 L53 12 L67 42 M76 43 L85 12 L94 17 L87 48 M46 57 L27 43 M108 53 L130 38" className="animal-detail" />
      <circle cx="117" cy="50" r="3" className="animal-eye" />
    </svg>
  );
}

function Stars() {
  const stars = Array.from({ length: 54 }, (_, index) => ({
    left: `${(index * 37 + 11) % 97}%`,
    top: `${(index * 19 + 7) % 67}%`,
    delay: `${(index % 9) * 0.43}s`,
    size: index % 7 === 0 ? 3 : index % 3 === 0 ? 2 : 1.3,
  }));

  return (
    <div className="stars" aria-hidden="true">
      {stars.map((star, index) => (
        <i
          key={index}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}

function NightSky() {
  return (
    <section className="night-hero" id="beginning">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />
      <Stars />
      <div className="moon-haze" />
      <div className="distant-ridge ridge-back" />
      <div className="distant-ridge ridge-front" />
      <div className="hero-copy">
        <p className="eyebrow">ИНТЕРАКТИВНОЕ ПУТЕШЕСТВИЕ</p>
        <h1>Мир коми</h1>
        <p className="hero-subtitle">Истории, которые хранит север</p>
        <a className="scroll-cue" href="#lake">
          <span>Спуститься к озеру</span>
          <i aria-hidden="true">↓</i>
        </a>
      </div>
      <div className="hero-bottom-note">СЕВЕР · ПАМЯТЬ · МИРОЗДАНИЕ</div>
    </section>
  );
}

function LakeScene() {
  return (
    <section className="lake-scene" id="lake">
      <div className="lake-sky" />
      <div className="lake-mist mist-a" />
      <div className="lake-mist mist-b" />
      <div className="lake-moon" />
      <div className="lake-treeline treeline-far" />
      <div className="lake-water">
        <div className="water-reflection" />
        <div className="water-ripple ripple-one" />
        <div className="water-ripple ripple-two" />
        <div className="water-ripple ripple-three" />
      </div>
      <div className="lake-treeline treeline-near" />
      <div className="lake-vignette" />
      <div className="lake-location-label">
        <span className="location-dot" />
        <span>У ОЗЕРА</span>
      </div>
    </section>
  );
}

function Journal({ open, onClose, discoveries }) {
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
