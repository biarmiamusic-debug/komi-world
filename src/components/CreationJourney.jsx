import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import "../journey.css";

const captions = [
  ["creation.1", 0, 0.15],
  ["creation.2", 0.17, 0.29],
  ["creation.3", 0.31, 0.43],
  ["creation.4", 0.45, 0.57],
  ["creation.5", 0.59, 0.72],
  ["creation.6", 0.74, 0.87],
  ["creation.7", 0.89, 1.01],
];

export default function CreationJourney() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeCaption, setActiveCaption] = useState("creation.1");
  const activeCaptionRef = useRef("creation.1");
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    let frame = 0;
    let target = 0;
    let current = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      target = Math.max(0, Math.min(1, -rect.top / distance));
    };
    const draw = () => {
      current += (target - current) * (reduced ? 1 : 0.075);
      const caption = captions.find((entry) => current >= entry[1] && current < entry[2])?.[0] ?? "";
      if (caption !== activeCaptionRef.current) {
        activeCaptionRef.current = caption;
        setActiveCaption(caption);
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
          canvas.width = Math.round(w * ratio);
          canvas.height = Math.round(h * ratio);
        }
        const ctx = canvas.getContext("2d");
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        const p = current;
        const smooth = (a, b) => {
          const x = Math.max(0, Math.min(1, (p - a) / (b - a)));
          return x * x * (3 - 2 * x);
        };
        const land = smooth(0.56, 0.83);
        const sky = smooth(0.72, 0.96);
        const dive = smooth(0.38, 0.47) * (1 - smooth(0.54, 0.63));
        const waterLine = h * (0.57 - land * 0.2);
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, "#050d18");
        gradient.addColorStop(0.52, "#102b38");
        gradient.addColorStop(1, "#06141b");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
        const water = ctx.createLinearGradient(0, waterLine, 0, h);
        water.addColorStop(0, "#254b55");
        water.addColorStop(0.35, "#102d39");
        water.addColorStop(1, "#030b12");
        ctx.fillStyle = water;
        ctx.fillRect(0, waterLine, w, h - waterLine);
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.strokeStyle = "#c6d4cb";
        for (let i = 0; i < 85; i++) {
          const y = waterLine + ((i * 37) % Math.max(1, h - waterLine));
          const x = (i * 97) % w;
          const len = 8 + (i % 7) * 5;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
        }
        ctx.restore();

        if (p > 0.16 && p < 0.48) {
          const birds = Math.min(1, smooth(0.15, 0.2)) * (1 - smooth(0.41, 0.49));
          ctx.save();
          ctx.globalAlpha = birds;
          const y = waterLine - 8;
          ctx.fillStyle = "#e4e9e4";
          ctx.beginPath(); ctx.ellipse(w * 0.36, y, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#e4e9e4"; ctx.lineWidth = 7; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(w * 0.38, y - 2); ctx.quadraticCurveTo(w * 0.4, y - 38, w * 0.43, y - 37); ctx.stroke();
          ctx.fillStyle = "#c6a875"; ctx.fillRect(w * 0.43, y - 39, 9, 3);
          ctx.fillStyle = "#071116";
          ctx.beginPath(); ctx.ellipse(w * 0.65, y + 2, 31, 11, -0.08, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(w * 0.62, y - 12, 8, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        if (dive > 0) {
          ctx.globalAlpha = dive;
          ctx.strokeStyle = "rgba(198,216,208,.45)";
          for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.ellipse(w * 0.65, waterLine + 18, 18 + i * 16, 4 + i * 4, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = "#07151d";
          ctx.beginPath(); ctx.ellipse(w * 0.65, waterLine + 55, 15, 30, -0.25, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }

        if (land > 0) {
          ctx.globalAlpha = land;
          ctx.fillStyle = "#1b382f";
          ctx.beginPath(); ctx.moveTo(0, waterLine);
          for (let x = 0; x <= w; x += 24) ctx.lineTo(x, waterLine - 10 - Math.sin(x * 0.012) * 13);
          ctx.lineTo(w, waterLine + 8); ctx.lineTo(0, waterLine + 8); ctx.closePath(); ctx.fill();
          for (let i = 0; i < 44; i++) {
            const x = (i * 71) % w;
            const base = waterLine + 2;
            const height = 18 + ((i * 29) % 52);
            ctx.fillStyle = i % 2 ? "#19382d" : "#27493b";
            ctx.beginPath(); ctx.moveTo(x, base - height); ctx.lineTo(x - 12, base); ctx.lineTo(x + 12, base); ctx.closePath(); ctx.fill();
          }
          ctx.globalAlpha = 1;
        }

        if (sky > 0) {
          ctx.globalAlpha = sky * 0.32;
          const aurora = ctx.createLinearGradient(0, 0, w, h * 0.55);
          aurora.addColorStop(0, "transparent");
          aurora.addColorStop(0.5, "#6fc49a");
          aurora.addColorStop(1, "transparent");
          ctx.fillStyle = aurora;
          ctx.fillRect(0, 0, w, h * 0.65);
          ctx.globalAlpha = 1;
        }
      }
      frame = window.requestAnimationFrame(draw);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    frame = window.requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="creation-journey" ref={sectionRef} aria-label={t("creation.aria")}>
      <div className="creation-sticky">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="creation-copy" aria-live="polite">
          {activeCaption && <p key={activeCaption}>{t(activeCaption)}</p>}
          <span className="creation-source">{t("creation.source")}</span>
          <details className="creation-sources">
            <summary>{t("creation.sourcesButton")}</summary>
            <p>{t("creation.sourcesText")}</p>
            <a href="https://folklore.ee/sator/wp-content/uploads/2024/04/Sator_24_07.pdf" target="_blank" rel="noreferrer">П. Лимеров · статья 2024 года</a>
          </details>
        </div>
        <div className="creation-scroll-cue">{t("creation.scroll")} ↓</div>
      </div>
    </section>
  );
}