# Ergo

A single-file, static prototype of **Ergo**, an AI agent interface. It recreates the look and feel of a dark, full-page chat app — no build step, no dependencies, just open `index.html` in a browser.

## Features

- **Splash intro** — the Cipher logo animates in for 2 seconds on load, then the login screen appears.
- **Login screen** — email/password form plus a "Continue without an account" guest button (any input works in the prototype).
- **Chat screen** — message log with user bubbles and agent replies, a reset/new-chat button, sign out, and an input bar with send and mic controls.
- **Thinking state** — while the agent is "thinking", its **Ergo** logo pulses next to a shimmering "Thinking…" label.
- **Voice mode** — full-screen black overlay with an animated waveform, a live captioned transcript, and a stop control (also closable with `Esc`).
- **Placeholder replies** — Ergo is not connected to a model yet, so it apologises and asks you to check back later.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The entire app: markup, styles and scripts inline. |
| `Cipher.svg` | White Cipher logo (source for the `#mark` symbol used in the splash intro only). |
| `Ergo.svg` | Main Ergo logo (source for the `#ergo` symbol used in the login, header and chat avatars). |
| `favicon.svg` | Browser tab icon: the Ergo logo on a dark rounded tile. |

## Usage

Open `index.html` directly in any modern browser, or serve the folder with any static file server:

```sh
npx serve .
```

## Notes

- Layout is responsive and uses `env(safe-area-inset-*)` for notched devices.
- Animations respect `prefers-reduced-motion`.
- The theme is dark-only by design.
