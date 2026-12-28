# OPEN WORLD · City Relay

A playable Three.js open-world driving game with a timed City Relay, five city hubs, exploration, local jobs, farming and a garage.

## Run locally

Install Node.js 20.19+ or 22.12+, then run the following in this folder.

```sh
npm install
npm test
npm run dev
```

For a standalone build, run `npm run build` and open `OPEN-WORLD.html`. A WebGL-capable browser is required.

## Play

Choose **Play City Relay** to drive through the gates of Los Santos and return before time runs out. Select Market Cut or Outer Loop in the City Relay panel. Earn medals and credits and beat your best time. Choose **Explore open world** for free roam.

Use WASD or arrows to drive, Space to brake, and E to exit. On foot, use Shift to run, Space to jump, E to interact, and Tab to switch characters. Touch devices use the left stick and separate action buttons. M opens the map, P opens tasks, and Esc pauses.

The city hubs are Miami, Los Santos, Liberty City, Sunridge and Harbor Point. Travel from the field menu. Local jobs, the Los Santos farm, the Miami home, contacts, the garage and the vehicle store remain available.

## Publish

The GitHub package includes a static `docs/index.html` and root `index.html`. After editing the source in that package, run `npm run publish:site` from its `source` directory to rebuild both files.

In the GitHub package, see the root README and CHALLENGE-GUIDE.md for publishing and challenge notes. Three.js is MIT-licensed. Its notice is in `THIRD_PARTY_NOTICES.txt` and the standalone HTML.
