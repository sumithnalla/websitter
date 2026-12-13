# WebSitter

The WebSitter marketing website, built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Structure

- `src/` — application source code and UI components
- `public/` — public site assets
- `scripts/google-apps-script/Code.gs` — contact-form email handler for Google Apps Script
- `.env` — local contact-form endpoint configuration (not committed)
- `.env.example` — configuration template

## Run locally

```powershell
npm install
npm run dev
```

For contact-form submissions, deploy `scripts/google-apps-script/Code.gs` as a Google Apps Script web app and set `VITE_APPS_SCRIPT_URL` in `.env`.