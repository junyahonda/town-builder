# Pinehaven (town-builder)

A small, original, touch-friendly town-builder for **town.junyahonda.com**. No accounts, ads, paid currency, backend, or runtime dependencies.

## Run locally

Use Node.js 24 and Python 3 (both are already available in the Devin environment; load Node with `source ~/.nvm/nvm.sh` if needed).

```sh
npm start
# http://localhost:4173
npm test
npm run build
```

`npm start` serves the source with Python’s static server. The build copies only the game’s public files to `dist/`. No dependency installation is needed. Use a local HTTP server rather than opening `index.html` with `file://` because the game uses ES modules.

## Play

- Drag the illustrated isometric map to pan. Pinch or use + / − to zoom; use the crosshair to center. Keyboard arrow keys pan when the map is focused.
- Tap a character on the map to open their tasks. Browser/Android Back closes the current sheet or cancels placement, including nested views.
- **Build** a home, community building, shop, or decoration. Tap an unoccupied, non-road patch; confirm to pay. Canceling is free. Tap a placed building and choose **Move** to reposition it at no cost.
- **Neighbors** unlock through buildings: Robin (town hall), Wren (farm), Milo (café), Ada (school), Dr. Fern (hospital). Each has four timed jobs. Indoor jobs take the character off the map. Collect completed jobs manually.
- Tap a building to schedule one of four revenue shifts, from 20 seconds to 8 hours. Longer shifts pay more total coins. Collect when ready and choose the next shift.
- Farm crops run independently of farm revenue: radishes (15 seconds), carrots (1 minute), corn (10 minutes), pumpkins (1 hour). Buy seeds, wait, harvest for more coins.
- The journal awards one-time milestone rewards. Building, harvests, and collections also earn XP.
- Change between spring, summer, autumn, and winter from the season chip or Settings. Seasons affect the art, not rewards.

## Persistence

The entire town uses localStorage key `pinehaven.save.v1`, saved after every action and on page hide. Timers store absolute timestamps, so they continue while the page is closed. They finish once; offline time does not generate repeated automatic income. Rewards never expire. This is a single-player local game and device clock changes are not prevented.

Progress belongs to the current browser, device, and origin. A localhost/preview save does not transfer automatically to the custom domain. Export a JSON backup in Settings and import it on the other device/origin. Clearing browser data deletes saves. Invalid saves are not silently overwritten: the game opens a fresh town with auto-save paused until a valid import or explicit reset. Storage failures are surfaced; exporting still works. A reset and import require confirmation.

Android Chrome can add the game to the home screen using the included manifest and icons. After one complete online visit, the service worker caches all game assets, including self-hosted fonts, for offline reloads. Settings shows when offline preparation has finished. Clearing site data removes both the save and the offline cache. The build hashes public assets into a versioned cache name and activation removes older Pinehaven asset caches without touching localStorage. Online requests refresh cached assets; network failures fall back to the cached game. Service workers require HTTPS (or localhost); authenticated preview proxies may not permit them.

## Deploy on GitHub Pages

The workflow runs tests and builds on pull requests. Pushes to `main` additionally deploy `dist/` to Pages using GitHub’s official artifact/deploy actions. In repository Settings → Pages choose **GitHub Actions** as the source. The built artifact includes `CNAME` with `town.junyahonda.com`.

Set DNS for `town` to `junyahonda.github.io`, configure the custom domain in repository Pages settings, then enable HTTPS when the certificate is ready. The workflow has only contents-read, Pages-write and OIDC permissions, with deployment restricted to a push to main. A GitHub Pages custom domain/DNS configuration is external to this repository.

## Structure

- `engine.js`: testable economy, placement, timers, progression, save validation.
- `art.js`: original procedural Canvas 2D building, landscape, character art and touch camera.
- `app.js`: accessible HTML controls and game orchestration.
- `style.css`: responsive desktop/phone layout and panels.
- `tests/engine.test.js`: placement, spending, unlocks, timers, crops, and save integrity.

All game art and characters are original. Pinehaven is not affiliated with any existing town-builder franchise.
