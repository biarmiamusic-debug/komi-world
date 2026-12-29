import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function AnimalMark({ type = "elk", className = "" }) {
  const { t } = useLanguage();

  // Декоративные эскизы для прототипа, не копии исторических предметов.
  const common = {
    className: `animal-mark ${className}`,
    viewBox: "0 0 160 110",
    role: "img",
    "aria-label": t("animalMark.label"),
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
