# CLAUDE.md — MRBD WebGPU Test

Project notes for AI coding agents.

## What this repo is

A static, single-page Web App that detects WebGPU support and is intended to be loaded onto **Meta Ray-Ban Display (MRBD)** glasses via the Meta AI app's "Add a Web App" developer flow.

## Hard constraints (do not change without reason)

- **Viewport is fixed at 600×600.** The MRBD waveguide overlay does not scroll or scale.
- **Black background = transparent on the display.** Keep `--bg: #000` and use bright colors for foreground content.
- **No mouse, touch, or text input on the glasses.** Navigation is the Meta Neural Band or temple captouch, translated to `ArrowUp / ArrowDown / ArrowLeft / ArrowRight / Enter`. Every interactive element needs `.focusable` and must accept keyboard focus.
- **Must be served over HTTPS** to load on the glasses. GitHub Pages (`https://phdev.github.io/MRDB-WebGPU-Test/`) is the canonical deployment for this repo.

## Files

- `index.html` — single-screen layout: status badge, details table, Re-check button.
- `styles.css` — dark/additive palette, 600×600 stage, focus-visible styling for D-pad.
- `app.js` — WebGPU probe (`navigator.gpu` → `requestAdapter` → `adapter.info` → `requestDevice`). Runs on load and on Re-check.
- `README.md` — user-facing setup/deploy instructions.

## Adding features

When extending the app, preserve:

1. The 600×600 stage and dark theme.
2. Auto-focus on a sensible default element so a single `Enter` advances the most common action.
3. Use only standard W3C web APIs documented as supported by MRBD Web Apps (display, IMU, geolocation, web storage). Camera, microphone, and text input are unsupported.

## Deployment

- Pushes to `main` are auto-deployed by GitHub Pages (Pages source: `main` branch, root).
- After enabling Pages once, re-deploy is just `git push`.

## Testing locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`, size the Chrome viewport to 600×600 (Chrome DevTools → device toolbar), and use arrow keys + Enter to simulate the D-pad.
