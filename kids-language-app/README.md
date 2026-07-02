# Milo's Word Adventure

A speaking-and-listening language app for young children (around age 5) built with React, TypeScript, Vite, and Tailwind CSS.

Kids learn through **listening and speaking, not reading**. Milo the fox mascot speaks every word aloud (Web Speech Synthesis), and children practice saying words back into the microphone (Web Speech Recognition) or tap the picture that matches what they heard. Progress is gamified with a world map, stars, and unlockable levels.

## Features

- **No-reading UI** — navigation is driven by icons, emoji, and the mascot's voice, not text.
- **Milo the mascot** — a hand-drawn SVG fox with idle, talking, happy, and thinking animations.
- **Two round types per level** — "Listen & Point" (multiple choice) and "Say It Back" (speak into the mic), plus a mixed review level.
- **Gamified world map** — 5 vocabulary worlds (animals, colors, numbers, food, family), each with 3 levels that unlock in sequence, earning up to 3 stars per level.
- **Spanish and French** vocabulary packs (easy to extend — see `src/data/vocabulary.ts` and `src/data/languages.ts`).
- **Parent Corner** — a simple math-gated settings screen with progress stats, mute toggle, and progress reset.
- **Non-punitive feedback** — wrong answers get a gentle retry, never a fail state.

## Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # type-check and build for production
npm run lint      # run oxlint
```

Speech recognition works best in Chrome-based browsers. When unsupported, the "Say It Back" rounds fall back to a manual "I said it!" confirmation button so the game still flows for every child.
