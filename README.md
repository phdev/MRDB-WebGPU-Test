# MRBD WebGPU Test

A minimal Web App for **Meta Ray-Ban Display (MRBD)** glasses that probes whether the on-glasses runtime exposes WebGPU.

## What it does

On load (and on every Re-check) it runs the canonical WebGPU feature probe:

1. Checks for `navigator.gpu`.
2. Awaits `navigator.gpu.requestAdapter()`.
3. Reads `adapter.info` (vendor, architecture).
4. Awaits `adapter.requestDevice()`.

The badge shows one of:

- `CHECKING…` — probe in flight
- `SUPPORTED` — adapter and device both granted
- `NOT SUPPORTED` — with the failing step in the reason line

## Run

Open `index.html` in any browser, or serve the directory:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to MRBD

The app must be hosted over **HTTPS** at a publicly accessible URL (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.). Then in the Meta AI app:

1. Settings → App Info → tap version 5× → enable **Developer Mode**.
2. App Settings → App Connections → **Web Apps** → **Add a Web App**.
3. Enter a name and the HTTPS URL → **Connect**.

The app will appear at the bottom of the MRBD app grid.

## Design constraints honored

- Fixed **600×600** viewport.
- Pure black background (renders transparent on the additive waveguide).
- High-contrast bright UI colors.
- D-pad navigation: a single `.focusable` button auto-focuses; `Enter` re-runs the probe.
- No scrolling, no mouse, no text input.
