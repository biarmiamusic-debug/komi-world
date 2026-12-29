import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function LakeScene() {
  const { t } = useLanguage();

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
        <span>{t("lake.location")}</span>
      </div>
    </section>
  );
}
