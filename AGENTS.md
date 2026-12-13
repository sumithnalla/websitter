# Websitter repository rules

- Follow `md files/Websitter_Codex_Build_Plan.md` phase by phase and use `md files/routes.manifest.json` as the route source of truth.
- Preserve the current homepage design. Do not change `tailwind.config.ts`, `src/index.css`, or existing CSS class definitions; add only namespaced CSS when needed.
- Do not invent business facts, testimonials, results, prices, addresses, team sizes, awards, or statistics. Record missing information in `progress-tracker.md`.
- Build new pages from reusable templates and page data rather than one-off route JSX.
- Run each phase gate before moving on. Update `progress-tracker.md`, then commit and push each completed phase to `feat/site-expansion`.
- Keep `.env` local and untracked. Commit `.env.example` only.
