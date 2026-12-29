import { useLanguage } from "../i18n/LanguageProvider.jsx";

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

export default function NightSky() {\n  const { t } = useLanguage();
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
        <p className="eyebrow">{t("hero.eyebrow")}</p>
        <h1>{t("hero.title")}</h1>
        <p className="hero-subtitle">{t("hero.subtitle")}</p>
        <a className="scroll-cue" href="#lake">
          <span>{t("hero.scroll")}</span>
          <i aria-hidden="true">↓</i>
        </a>
      </div>
      <div className="hero-bottom-note">{t("hero.footer")}</div>
    </section>
  );
}

