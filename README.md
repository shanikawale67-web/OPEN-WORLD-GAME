# OPEN WORLD · City Relay

An original Three.js browser driving and exploration game. Race through the gates of Los Santos, time the green signals, choose a shortcut or outer loop, and earn a medal. Then explore Miami, Liberty City, Sunridge and Harbor Point, take local jobs, farm and visit the garage.

## Play

Open the published GitHub Pages URL after enabling Pages. The game runs in a WebGL-capable desktop or mobile browser. No account, installation or payment is needed to play.

The opening screen offers City Relay and free exploration. Drive with WASD or arrow keys, brake with Space and exit with E. On mobile, use the left stick to steer and the right buttons for acceleration, reverse and braking. On foot, use Shift to run, Space to jump, E to interact and Tab to switch characters. Drag the world to look on touch devices. M opens the map, P opens tasks and Esc pauses.

## Publish on GitHub Pages

1. Extract the ZIP and upload the **contents** to the root of your GitHub repository. The root should contain `index.html`, `docs` and `source`.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose your main branch and the `/docs` folder, then save.
4. Open the Pages URL shown by GitHub once deployment finishes. Test it in a private browser window.

## Develop

The editable project is in `source`. Install Node.js 20.19+ or 22.12+, then run the following from that directory.

```sh
npm install
npm test
npm run dev
```

To rebuild the static site after editing, run `npm run build` and then `node publish.mjs` from `source`. Commit the updated `index.html` and `docs/index.html` too.

Three.js is MIT-licensed. See `source/THIRD_PARTY_NOTICES.txt`. All game geometry, music and effects are generated in code. The city layouts are original procedural designs. This project has no affiliation with any other game publisher.

See [CHALLENGE-GUIDE.md](CHALLENGE-GUIDE.md) for the pitch and submission requirements.
