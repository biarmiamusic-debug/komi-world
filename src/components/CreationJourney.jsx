import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import { worlds } from "../data/worldData.js";
import { explorationPoints } from "../data/explorationData.js";
import "../journey.css";

const captions = [
  ["creation.1", 0.0, 0.1],
  ["creation.2", 0.14, 0.27],
  ["creation.3", 0.3, 0.41],
  ["creation.4", 0.46, 0.56],
  ["creation.5", 0.61, 0.72],
  ["creation.6", 0.76, 0.88],
  ["creation.7", 0.92, 1.08],
  ["creation.8", 1.24, 1.44],
  ["creation.9", 1.64, 1.82],
  ["creation.10", 2.06, 2.22],
];

const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (value, from, to) => {
  const x = clamp((value - from) / (to - from));
  return x * x * (3 - 2 * x);
};

function drawSwan(ctx, x, y, size, drift) {
  ctx.save();
  ctx.translate(x, y + Math.sin(drift) * 2);
  ctx.fillStyle = "#e7ece8";
  ctx.shadowColor = "rgba(210,226,220,.28)";
  ctx.shadowBlur = size * 0.16;

  // Body and folded wing.
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.36, -0.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#cbd6d2";
  ctx.beginPath();
  ctx.moveTo(-size * 0.72, -size * 0.08);
  ctx.quadraticCurveTo(-size * 0.18, -size * 0.58, size * 0.56, -size * 0.14);
  ctx.quadraticCurveTo(size * 0.05, size * 0.28, -size * 0.72, -size * 0.08);
  ctx.fill();

  // Long curved neck, head and orange bill make the swan silhouette clear.
  ctx.strokeStyle = "#f0f2ed";
  ctx.lineWidth = size * 0.19;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(size * 0.58, -size * 0.04);
  ctx.bezierCurveTo(size * 1.05, -size * 0.05, size * 1.12, -size * 0.72, size * 0.83, -size * 0.98);
  ctx.stroke();
  ctx.fillStyle = "#f0f2ed";
  ctx.beginPath();
  ctx.ellipse(size * 0.8, -size * 1.01, size * 0.19, size * 0.14, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c68e54";
  ctx.beginPath();
  ctx.moveTo(size * 0.93, -size * 1.04);
  ctx.lineTo(size * 1.22, -size * 1.0);
  ctx.lineTo(size * 0.95, -size * 0.94);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#27302d";
  ctx.beginPath();
  ctx.arc(size * 0.84, -size * 1.06, Math.max(1.5, size * 0.025), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLoon(ctx, x, y, size, angle, drift) {
  ctx.save();
  ctx.translate(x, y + Math.sin(drift + 1.2) * 1.5);
  ctx.rotate(angle);
  ctx.shadowColor = "rgba(165,198,197,.35)";
  ctx.shadowBlur = size * 0.14;
  ctx.fillStyle = "#081116";

  // Low, elongated body.
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.34, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Raised neck, rounded head and a straight pointed bill.
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#081116";
  ctx.lineWidth = size * 0.24;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-size * 0.64, -size * 0.02);
  ctx.quadraticCurveTo(-size * 0.94, -size * 0.25, -size * 0.96, -size * 0.55);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-size * 0.96, -size * 0.57, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4f5c5d";
  ctx.beginPath();
  ctx.moveTo(-size * 1.08, -size * 0.57);
  ctx.lineTo(-size * 1.43, -size * 0.51);
  ctx.lineTo(-size * 1.08, -size * 0.46);
  ctx.closePath();
  ctx.fill();

  // Pale throat and small pale markings on the dark back.
  ctx.strokeStyle = "#d5ded9";
  ctx.lineWidth = size * 0.095;
  ctx.beginPath();
  ctx.moveTo(-size * 0.91, -size * 0.36);
  ctx.quadraticCurveTo(-size * 0.72, -size * 0.12, -size * 0.56, -size * 0.04);
  ctx.stroke();
  ctx.fillStyle = "#cbd6d1";
  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath();
    ctx.ellipse(-size * 0.38 + i * size * 0.105, -size * 0.12 + (i % 2) * size * 0.07, size * 0.025, size * 0.045, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#dce5df";
  ctx.beginPath();
  ctx.arc(-size * 1.01, -size * 0.62, Math.max(1.3, size * 0.025), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSpruce(ctx, x, baseY, height, color) {
  if (height < 1) return;
  const width = height * 0.35;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, baseY - height);
  for (let i = 1; i <= 7; i += 1) {
    const y = baseY - height + (height * i) / 7;
    const half = (width * i) / 14;
    ctx.lineTo(x + half, y);
    ctx.lineTo(x + half * 0.38, y - height * 0.055);
  }
  ctx.lineTo(x, baseY);
  for (let i = 7; i >= 1; i -= 1) {
    const y = baseY - height + (height * i) / 7;
    const half = (width * i) / 14;
    ctx.lineTo(x - half * 0.38, y - height * 0.055);
    ctx.lineTo(x - half, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawAurora(ctx, width, height, progress, time) {
  const strength = smooth(progress, 0.72, 1.02);
  if (strength <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let band = 0; band < 4; band += 1) {
    const y = height * (0.22 + band * 0.075);
    const sway = Math.sin(time * 0.15 + band) * height * 0.035;
    const gradient = ctx.createLinearGradient(0, y - height * 0.13, width, y + height * 0.12);
    gradient.addColorStop(0, "rgba(111,196,154,0)");
    gradient.addColorStop(0.45, "rgba(111,196,154,.26)");
    gradient.addColorStop(1, "rgba(111,196,154,0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = height * (0.055 + band * 0.012);
    ctx.globalAlpha = strength * 0.48;
    ctx.beginPath();
    ctx.moveTo(-20, y + sway);
    ctx.bezierCurveTo(width * 0.24, y - height * 0.13 + sway, width * 0.58, y + height * 0.17 - sway, width + 20, y - height * 0.03);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRoots(ctx, width, height, progress, time) {
  const reveal = smooth(progress, 2.02, 2.2);
  if (reveal <= 0) return;
  ctx.save();
  ctx.globalAlpha = reveal * 0.68;
  ctx.strokeStyle = "#587b73";
  ctx.lineCap = "round";
  for (let i = 0; i < 11; i += 1) {
    const startX = width * (0.12 + i * 0.076);
    const sway = Math.sin(time * 0.22 + i) * 12;
    ctx.lineWidth = 2 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(startX, height * 0.03);
    ctx.bezierCurveTo(startX + sway, height * 0.26, startX - width * 0.06 + sway, height * 0.44, startX + (i % 2 ? 1 : -1) * width * (0.08 + (i % 3) * 0.025), height * 0.86);
    ctx.stroke();
  }
  ctx.restore();
}

export default function CreationJourney({ onDiscover }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeCaption, setActiveCaption] = useState("creation.1");
  const [level, setLevel] = useState("");
  const [picked, setPicked] = useState(null);
  const levelRef = useRef("");
  const activeCaptionRef = useRef("creation.1");
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let frame = 0;
    let target = 0;
    let current = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: 150 }, (_, i) => ({
      x: ((i * 73) % 997) / 997,
      y: (((i * 47) % 521) / 521) * 0.58,
      size: 0.5 + ((i * 13) % 11) / 10,
      phase: (i * 17) % 31,
    }));
    const waveMarks = Array.from({ length: 230 }, (_, i) => ({
      x: ((i * 137) % 991) / 991,
      depth: Math.pow(((i * 67) % 997) / 997, 1.55),
      length: 10 + ((i * 19) % 53),
      phase: (i * 29) % 37,
    }));
    const distantTrees = Array.from({ length: 80 }, (_, i) => ({
      x: ((i * 127) % 997) / 997,
      height: 0.025 + ((i * 31) % 73) / 1000,
      delay: ((i * 23) % 100) / 100,
    }));
    const nearTrees = Array.from({ length: 32 }, (_, i) => ({
      x: i % 2 ? ((i * 47) % 230) / 1000 : 1 - ((i * 53) % 230) / 1000,
      height: 0.08 + ((i * 17) % 90) / 1000,
      delay: ((i * 11) % 100) / 100,
    }));

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / distance);
      target = progress * 2.34;
    };

    const draw = (timestamp) => {
      current += (target - current) * (reducedMotion ? 1 : 0.075);
      if (Math.abs(target - current) < 0.0005) current = target;
      const p = current;
      const time = reducedMotion ? 0 : timestamp / 1000;
      const caption = captions.find((entry) => p >= entry[1] && p < entry[2])?.[0] ?? "";
      if (caption !== activeCaptionRef.current) {
        activeCaptionRef.current = caption;
        setActiveCaption(caption);
      }

      const nextLevel = p >= 1.22 && p < 1.52 ? "upper" : p >= 1.6 && p < 1.88 ? "middle" : p >= 2.06 ? "lower" : "";
      if (nextLevel !== levelRef.current) {
        levelRef.current = nextLevel;
        setLevel(nextLevel);
        setPicked(null);
      }

      const horizon = height * (0.62 - 0.075 * smooth(p, 0.58, 0.88));
      const land = smooth(p, 0.59, 0.9);
      const forestGrowth = smooth(p, 0.72, 1.02);
      const skyBirth = smooth(p, 0.68, 0.98);
      const underwater = smooth(p, 0.43, 0.51) * (1 - smooth(p, 0.61, 0.69));
      const diveProgress = smooth(p, 0.43, 0.64);
      const earthRise = smooth(p, 0.62, 0.83);
      const upperTransition = smooth(p, 1.08, 1.3) * (1 - smooth(p, 1.48, 1.66));
      const lowerTransition = smooth(p, 1.86, 2.08);

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#03070e";
      ctx.fillRect(0, 0, width, height);
      ctx.save();
      ctx.translate(0, height * (0.8 * upperTransition - lowerTransition));
      const skyGradient = ctx.createLinearGradient(0, 0, 0, horizon);
      skyGradient.addColorStop(0, "#03070e");
      skyGradient.addColorStop(0.56, skyBirth > 0.3 ? "#102c37" : "#0a1721");
      skyGradient.addColorStop(1, skyBirth > 0.3 ? "#3e5c58" : "#1b3038");
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#e7e1cc";
      for (const star of stars) {
        ctx.globalAlpha = (0.2 + 0.6 * skyBirth) * (0.56 + 0.44 * Math.sin(time + star.phase));
        ctx.fillRect(star.x * width, star.y * height, star.size, star.size);
      }
      ctx.globalAlpha = 1;

      const waterGradient = ctx.createLinearGradient(0, horizon, 0, height);
      waterGradient.addColorStop(0, "#284d55");
      waterGradient.addColorStop(0.35, "#102e39");
      waterGradient.addColorStop(1, "#030a11");
      ctx.fillStyle = waterGradient;
      ctx.fillRect(0, horizon, width, height - horizon);

      // The water remains one continuous surface throughout the sequence.
      ctx.strokeStyle = "#b8c8c0";
      ctx.lineWidth = 1;
      for (const mark of waveMarks) {
        const y = horizon + mark.depth * (height - horizon);
        const x = mark.x * width + Math.sin(time * 0.55 + mark.phase) * 12 * (mark.depth + 0.2);
        ctx.globalAlpha = (0.045 + 0.13 * (1 - mark.depth)) * (0.55 + 0.45 * Math.sin(time + mark.phase));
        ctx.beginPath();
        ctx.moveTo(x - mark.length / 2, y);
        ctx.lineTo(x + mark.length / 2, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // A single island grows out of the same water instead of cutting to a new picture.
      if (land > 0) {
        const halfWidth = width * (0.08 + land * 0.62);
        const crownY = horizon + height * (0.025 - earthRise * 0.16);
        const shoulder = height * (0.035 + land * 0.025);
        const earthGradient = ctx.createLinearGradient(0, crownY, 0, horizon + height * 0.34);
        earthGradient.addColorStop(0, "#68705a");
        earthGradient.addColorStop(0.23, "#344e3c");
        earthGradient.addColorStop(1, "#122c27");
        ctx.fillStyle = earthGradient;
        ctx.beginPath();
        ctx.moveTo(width / 2 - halfWidth, horizon + height * 0.2);
        ctx.quadraticCurveTo(width / 2 - halfWidth * 0.62, crownY + shoulder, width / 2, crownY);
        ctx.quadraticCurveTo(width / 2 + halfWidth * 0.58, crownY - shoulder * 0.3, width / 2 + halfWidth, horizon + height * 0.17);
        ctx.lineTo(width / 2 + halfWidth, horizon + height * 0.36);
        ctx.lineTo(width / 2 - halfWidth, horizon + height * 0.36);
        ctx.closePath();
        ctx.fill();

        // Small waves lap against the newly risen shore.
        ctx.globalAlpha = land * 0.48;
        ctx.strokeStyle = "#a7c0b4";
        for (let i = 0; i < 14; i += 1) {
          const x = width / 2 - halfWidth + (i / 13) * halfWidth * 2;
          const y = horizon + height * (0.17 + 0.014 * Math.sin(i * 2 + time));
          ctx.beginPath();
          ctx.moveTo(x - 9, y);
          ctx.lineTo(x + 9, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        for (const tree of distantTrees) {
          const h = height * tree.height * forestGrowth * clamp((forestGrowth - tree.delay * 0.42) * 2.5);
          drawSpruce(ctx, tree.x * width, horizon + height * 0.19, h, tree.delay > 0.5 ? "#19382f" : "#24463a");
        }
        for (const tree of nearTrees) {
          const h = height * tree.height * forestGrowth * clamp((forestGrowth - tree.delay * 0.5) * 2.4);
          drawSpruce(ctx, tree.x * width, height * 1.02, h, "#10271f");
        }

        // The small dark opening recalls the hole left to Omöl in the retelling.
        const holeReveal = smooth(p, 0.9, 0.97) * (1 - smooth(p, 1.08, 1.16));
        if (holeReveal > 0) {
          ctx.save();
          ctx.globalAlpha = holeReveal;
          ctx.fillStyle = "#080f0d";
          ctx.beginPath();
          ctx.ellipse(width * 0.52, crownY + height * 0.018, Math.max(5, width * 0.012), Math.max(3, height * 0.007), -0.08, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(174,151,105,.55)";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Swan and loon share the same water horizon and glide before the loon dives.
      const birdsAppear = smooth(p, 0.11, 0.18);
      const swanFade = 1 - smooth(p, 0.66, 0.74);
      const loonFade = 1 - smooth(p, 0.4, 0.46);
      if (birdsAppear > 0 && swanFade > 0) {
        ctx.globalAlpha = birdsAppear * swanFade;
        drawSwan(ctx, width * (0.31 + 0.025 * Math.sin(time * 0.22)), horizon - 7, Math.min(width, height) * 0.052, time);
      }
      if (birdsAppear > 0 && loonFade > 0) {
        ctx.globalAlpha = birdsAppear * loonFade;
        drawLoon(ctx, width * (0.67 - 0.025 * Math.sin(time * 0.2)), horizon - 3, Math.min(width, height) * 0.049, 0, time);
      }
      ctx.globalAlpha = 1;

      // Камера уходит под воду вслед за гагарой.
      const under = smooth(p, 0.43, 0.48) * (1 - smooth(p, 0.56, 0.61));
      if (under > 0) {
        const water = ctx.createLinearGradient(0, 0, 0, height);
        water.addColorStop(0, "#12343c");
        water.addColorStop(1, "#010406");
        ctx.save();
        ctx.globalAlpha = under;
        ctx.fillStyle = water;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // The loon continues the motion below the surface; rings follow its entry.
      if (underwater > 0) {
        const loonY = horizon + (height - horizon) * (0.13 + 0.56 * diveProgress);
        const loonX = width * (0.67 - 0.06 * diveProgress);
        ctx.save();
        ctx.globalAlpha = underwater;
        ctx.strokeStyle = "rgba(191,218,211,.65)";
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 5; i += 1) {
          const radius = 18 + i * 18 + smooth(p, 0.43, 0.58) * 32;
          ctx.beginPath();
          ctx.ellipse(width * 0.65, horizon + 9, radius, radius * 0.2, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        drawLoon(ctx, loonX, loonY, Math.min(width, height) * 0.045, 1.12, time);
        ctx.restore();
      }

      // The earth brought up from below first appears as a small clod, then widens into land.
      if (earthRise > 0) {
        const clodY = horizon + height * (0.2 - earthRise * 0.13);
        const clodSize = Math.min(width, height) * (0.018 + earthRise * 0.026);
        ctx.save();
        ctx.globalAlpha = earthRise;
        const glow = ctx.createRadialGradient(width * 0.5, clodY, 1, width * 0.5, clodY, clodSize * 3.5);
        glow.addColorStop(0, "rgba(209,184,125,.56)");
        glow.addColorStop(1, "rgba(209,184,125,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(width * 0.5 - clodSize * 4, clodY - clodSize * 4, clodSize * 8, clodSize * 8);
        ctx.fillStyle = "#a58e64";
        ctx.beginPath();
        ctx.moveTo(width * 0.5 - clodSize, clodY);
        ctx.quadraticCurveTo(width * 0.5 - clodSize * 0.5, clodY - clodSize * 1.1, width * 0.5 + clodSize * 0.15, clodY - clodSize * 0.8);
        ctx.quadraticCurveTo(width * 0.5 + clodSize * 1.2, clodY - clodSize * 0.4, width * 0.5 + clodSize, clodY + clodSize * 0.2);
        ctx.quadraticCurveTo(width * 0.5, clodY + clodSize * 0.8, width * 0.5 - clodSize, clodY);
        ctx.fill();
        ctx.restore();
      }

      drawAurora(ctx, width, height, p, time);
      ctx.restore();

      // Later scroll phases carry the same landscape upward, then descend into depth.
      if (upperTransition > 0) {
        ctx.save();
        ctx.fillStyle = "#e8e2c9";
        for (let i = 0; i < 160; i++) {
          ctx.globalAlpha = upperTransition * (0.35 + 0.35 * Math.sin(time + i));
          ctx.fillRect(((i * 0.6180339) % 1) * width, ((i * 0.4142135) % 1) * height * 0.8, 1.5, 1.5);
        }
        ctx.globalCompositeOperation = "screen";
        for (let i = 0; i < 110; i++) {
          const x = i / 109;
          const y = height * (0.5 + 0.12 * Math.sin(x * 5 - time * 0.15) + 0.04 * Math.sin(x * 17 + time * 0.2));
          const length = height * (0.18 + 0.24 * Math.abs(Math.sin(i * 0.27 + time * 0.1)));
          const ray = ctx.createLinearGradient(0, y - length, 0, y);
          ray.addColorStop(0, "rgba(123,143,192,0)");
          ray.addColorStop(0.75, "rgba(111,196,154,.8)");
          ray.addColorStop(1, "rgba(111,196,154,0)");
          ctx.globalAlpha = upperTransition * (0.14 + 0.18 * Math.abs(Math.sin(i * 0.07 + time * 0.3)));
          ctx.fillStyle = ray;
          ctx.fillRect(x * width - width / 120, y - length, width / 60, length);
        }
        ctx.restore();
      }
      if (lowerTransition > 0) {
        const top = height * (1 - lowerTransition);
        const depthGradient = ctx.createLinearGradient(0, top, 0, height);
        depthGradient.addColorStop(0, "rgba(3,8,13,0)");
        depthGradient.addColorStop(0.27, "rgba(8,31,39,.8)");
        depthGradient.addColorStop(1, "rgba(2,6,11,.98)");
        ctx.fillStyle = depthGradient;
        ctx.fillRect(0, top, width, height - top);
        drawRoots(ctx, width, height, p, time);
      }

      frame = window.requestAnimationFrame(draw);
    };

    const handleResize = () => {
      resize();
      measure();
    };

    resize();
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", handleResize);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="lake" className="creation-journey" ref={sectionRef} aria-label={t("creation.aria")}>
      <div className="creation-sticky">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="creation-copy" aria-live="polite">
          {activeCaption && <p key={activeCaption}>{t(activeCaption)}</p>}
          {!level && (
            <>
          <span className="creation-source">{t("creation.source")}</span>
          <details className="creation-sources">
            <summary>{t("creation.sourcesButton")}</summary>
            <p>{t("creation.sourcesText")}</p>
            <a href="https://folklore.ee/sator/wp-content/uploads/2024/04/Sator_24_07.pdf" target="_blank" rel="noreferrer">П. Лимеров · статья 2024 года</a>
          </details>
            </>
          )}
        </div>
        {!level && <div className="creation-scroll-cue">{t("creation.scroll")} ↓</div>}
        {level && (
          <>
            {explorationPoints[level].map((point, index) => (
              <button
                key={point.id}
                className={`world-hotspot hotspot-${index + 1}`}
                aria-label={t(point.titleKey)}
                aria-pressed={picked?.id === point.id}
                onClick={() => {
                  setPicked(point);
                  onDiscover(point, worlds.find((world) => world.id === level));
                }}
              >
                ✧<span>{t(point.titleKey)}</span>
              </button>
            ))}
            {picked && (
              <div className="world-card" aria-live="polite">
                <h3>{t(picked.titleKey)}</h3>
                <p>{t(picked.descriptionKey)}</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
