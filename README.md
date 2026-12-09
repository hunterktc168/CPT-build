# Workspace Shell

Initial repository shell prepared for pushing to GitHub and adding `grok-workspace-5-fixed.zip`.

## Next Steps

1. Push this shell to GitHub and add `grok-workspace-5-fixed.zip` to the repository root.
2. Unpack `grok-workspace-5-fixed.zip` into a new dedicated subfolder (for example, `grok-workspace-5-fixed/`) without overwriting existing root files.
3. Verify the unpacked folder contains:
   - `package.json`
   - `src/`
   - `scripts/`
   - `vite.config.ts`
4. Inspect `package.json`, `AGENTS.md`, and `vite.config.ts` to confirm the framework and Node.js version before installing or running scripts.
5. Install dependencies with:
   ```bash
   npm install --ignore-scripts
   ```
   *(Do not use `npm ci`, as `package-lock.json` may be out of sync with `package.json`.)*
6. Run static checks before starting the dev server:
   ```bash
   npm run typecheck
   npm run lint
   ```
7. Inspect `scripts/migrate.mjs` to determine environment variable requirements (such as `DATABASE_URL`) before running `npm run build`.
8. Start the development server (`npm run dev`, port `8080`) and check for page load, server, and browser console errors.

## Protected Paths

- Leave `.vercel/output`, `.grok`, and `artifacts` untouched (a fresh build replaces `.vercel/output`).
- Do not modify any files inside `src/components/workstation/`.
