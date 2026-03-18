const POSITIVE_EMOJIS = [
  "✨",
  "🌟",
  "💫",
  "🎉",
  "🥳",
  "👏",
  "💪",
  "🫶",
  "🌈",
  "🍀",
  "🔥",
  "🧠",
  "🧩",
  "🚀",
  "🏆",
  "⭐️",
  "✅",
  "🙂",
  "😊",
  "😌",
  "💛",
  "🫧"
];

export function randomPositiveEmoji() {
  return POSITIVE_EMOJIS[Math.floor(Math.random() * POSITIVE_EMOJIS.length)]!;
}

