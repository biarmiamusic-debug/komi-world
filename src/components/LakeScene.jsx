import { Forest } from "./Scenery.jsx";
import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function LakeScene() {
  const { t } = useLanguage();

  return (
    <section className="lake-scene" id="lake">
      <div className="lake-sky" />
      <div className="lake-mist mist-a" />
      <div className="lake-mist mist-b" />
      <div className="lake-moon" />
      <Forest layer="far" />
      <Forest layer="middle" />
      <div className="reflection"><Forest layer="middle" /></div>
      <div className="glint" />
      <Forest layer="near" />
      <div className="lake-vignette" />
      <div className="lake-location-label">
        <span className="location-dot" />
        <span>{t("lake.location")}</span>
      </div>
    </section>
  );
}
