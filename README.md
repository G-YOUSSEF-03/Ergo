# Ergo

AI agent interface, built with Vite + React + TypeScript.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
```

Production build:

```sh
npm run build    # type-check + bundle into dist/
npm run preview
```

## Structure

```
index.html            # Vite entry
src/
  main.tsx            # React root
  App.tsx             # screen router (splash → login → chat → voice)
  styles.css          # all app styles
  types.ts            # Screen / Message types
  lib/agent.ts        # askErgo(): replace this to connect a real model
  components/
    Splash.tsx        # 2s intro animation
    Login.tsx         # sign-in form + guest entry
    Chat.tsx          # message log, input bar, reset / sign out
    Voice.tsx         # waveform, live transcript, stop (Esc)
    Logo.tsx          # Ergo logo + splash monogram
    icons.tsx         # inline SVG icons
public/favicon.svg
```

## Notes

- Layout is responsive and uses `env(safe-area-inset-*)` for notched devices.
- Animations respect `prefers-reduced-motion`.
- The theme is dark-only by design.
- Placeholder replies come from `src/lib/agent.ts` until a model is connected.
