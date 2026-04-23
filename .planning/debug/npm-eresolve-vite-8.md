# Debug Session: npm-eresolve-vite-8

## Symptoms
- **Expected**: `npm install` succeeds.
- **Actual**: `npm install` fails with `ERESOLVE`.
- **Errors**:
  ```
  npm error While resolving: vite-plugin-pwa@1.2.0
  npm error Found: vite@8.0.3
  ...
  npm error Could not resolve dependency:
  npm error peer vite@"^3.1.0 || ^4.0.0 || ^5.0.0 || ^6.0.0 || ^7.0.0" from vite-plugin-pwa@1.2.0
  ```
- **Timeline**: Likely after upgrading to Vite 8.

## Hypotheses
1. `vite-plugin-pwa` is outdated and doesn't support Vite 8 yet.
2. The project can be forced to use the existing `vite-plugin-pwa` with `--legacy-peer-deps` or `--force`, but it might break.
3. We need to find a newer version of `vite-plugin-pwa` or wait for an update.

## Evidence
- `package.json` specifies `"vite": "^8.0.1"`.
- `package.json` specifies `"vite-plugin-pwa": "^1.2.0"`.
- `vite.config.js` proxies `/api` to `http://localhost:5000`.
- Search results indicate `vite-plugin-pwa@1.2.0` peer dependency only goes up to Vite 7, but it is generally compatible with Vite 8 via overrides.

## ROOT CAUSE FOUND
The `ERESOLVE` error was caused by `vite-plugin-pwa@1.2.0` having a strict peer dependency on Vite version < 8.
The `ECONNREFUSED` error during `npm run dev` was because the backend server (on port 5000) was not running.

## RESOLUTION
- **Fixed Dependencies**: Added an `overrides` field to the root `package.json` to force `vite-plugin-pwa` to use the installed Vite version.
- **Audited Install**: Ran `npm install` successfully.
- **Started Backend**: Backend server is now running on http://localhost:5000 (Mock Mode).
- **Started Frontend**: Frontend dev server is now running on http://localhost:5173.

## VERIFICATION
- `npm install` exit code: 0
- Backend log: "🚀 Server spinning proudly on http://localhost:5000"
- Frontend log: "VITE v8.0.3 ready in 1167 ms"

Status: **RESOLVED**
