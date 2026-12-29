// Контент отделён от интерфейса. Переводы хранятся в src/i18n/messages.js.
// Формулировки мифологических сюжетов остаются предварительными до проверки источников.

export const originStories = [
  {
    id: "bird",
    number: "I",
    titleKey: "story.bird.title",
    eyebrowKey: "story.bird.eyebrow",
    descriptionKey: "story.bird.description",
    image: "bird",
    promptKey: "story.bird.prompt",
  },
  {
    id: "two-forces",
    number: "II",
    titleKey: "story.duality.title",
    eyebrowKey: "story.duality.eyebrow",
    descriptionKey: "story.duality.description",
    image: "duality",
    promptKey: "story.duality.prompt",
  },
  {
    id: "earth",
    number: "III",
    titleKey: "story.earth.title",
    eyebrowKey: "story.earth.eyebrow",
    descriptionKey: "story.earth.description",
    image: "earth",
    promptKey: "story.earth.prompt",
  },
];

export const worlds = [
  {
    id: "upper",
    titleKey: "world.upper.title",
    subtitleKey: "world.upper.subtitle",
    descriptionKey: "world.upper.description",
    symbol: "bird",
    accent: "sky",
  },
  {
    id: "middle",
    titleKey: "world.middle.title",
    subtitleKey: "world.middle.subtitle",
    descriptionKey: "world.middle.description",
    symbol: "elk",
    accent: "earth",
  },
  {
    id: "lower",
    titleKey: "world.lower.title",
    subtitleKey: "world.lower.subtitle",
    descriptionKey: "world.lower.description",
    symbol: "lizard",
    accent: "deep",
  },
];
