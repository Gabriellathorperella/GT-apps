# Little Chefs — React Native Scaffold

A working project foundation for the "Little Chefs" kids cooking app (ages 5–10),
implementing the MVP scope from the build spec: one kitchen (Bakery), one fully
playable recipe (Rainbow Cupcake) with four mini-games, a Free Cook sandbox,
a recipe book, and a COPPA-friendly parent gate + settings area.

## What's implemented

- **Full navigation flow**: Home → Order → Cooking (mini-game sequence) → Serve
  → Recipe Book, plus Free Cook sandbox and a gated Parent Settings area.
- **Three real mini-game mechanics**, coded with `react-native-gesture-handler`
  + `react-native-reanimated`:
  - `ChopGame` — repeated tap, no fail state
  - `StirGame` — circular drag tracked by cumulative distance, not precision
  - `PlateGame` — free-form drag-and-drop decorating, any placement counts
  - a simple `HeatGame` (inline in `CookingScreen.tsx`) — wide-window timing tap
- **Local-only persistence** via AsyncStorage — no accounts, no server, no
  personal data collected (`GameContext.tsx`).
- **Parent gate** (`ParentGateScreen.tsx`) — simple math challenge before any
  settings screen, a standard COPPA-friendly pattern.
- **One full recipe** (`data/recipes.ts`) showing the data shape — add more
  recipes/kitchens by following the same pattern.

## What's stubbed / needs real assets before shipping

- All visuals currently use **emoji as placeholders** for illustrated art
  (ingredients, characters, kitchens). Swap `Text` emoji for `Image`
  components once art is ready.
- **No audio yet** — `// TODO` comments mark where SFX and voice-over calls
  belong (`expo-av` is already in `package.json` for this).
- Only **5 of the 6 MVP bakery recipes** are stubbed as comments in
  `data/recipes.ts` — duplicate the `bakeryCupcake` pattern to fill these in.
- `StirGame`'s gesture accumulator uses plain refs for readability; swap to
  Reanimated `useSharedValue` before shipping (noted inline in the file).

## Running it

```bash
npm install
npm start        # then press "i" for iOS simulator, "a" for Android, "w" for web
```

Requires [Expo Go](https://expo.dev/go) on a physical device, or an iOS/Android
simulator, or Node + Watchman for local dev.

## Project structure

```
little-chefs/
  App.tsx                        # root: providers + navigator
  src/
    navigation/AppNavigator.tsx  # all screen routes
    screens/                     # one file per screen (see build spec §7)
    components/minigames/        # reusable mini-game mechanics
    context/GameContext.tsx      # local game state + persistence
    data/recipes.ts              # recipe/kitchen content data
    types/index.ts               # shared TypeScript types
```

## Next steps (see full build spec for detail)

1. Replace emoji placeholders with real illustrated assets.
2. Add SFX + voice-over using `expo-av`, gated by `parentSettings.voiceOverEnabled`.
3. Fill in remaining bakery recipes, then add a second kitchen.
4. Add the sticker/recipe-book unlock animation on the Serve screen.
5. Playtest with actual 5–10 year olds for gesture forgiveness tuning
   (targetActions, DISTANCE_PER_STIR, heat warm-up timing).
