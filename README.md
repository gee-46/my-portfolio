# Gautam N Chipkar | Portfolio

Next.js portfolio with animated agents, a project archive, and the Career Adventure game. The homepage starts animations after the page loads. Use the bottom controls to pause or stop agents. The game launcher opens /game and uses a silent preview from public/adventure-preview.mp4.

## Development

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Content lives in src/data and src/app/page.tsx. After changing the data used by the game, regenerate public/game/profile.js with node --experimental-strip-types scripts/game-data.mjs.

## Verification

```sh
npm test
npm run build
npm run test:browser
```

The browser tests use Chrome. Run npm start to serve the production build.

## Vercel

Connect the repository to Vercel with main as the production branch. Select the Next.js preset, the repository root, npm ci and npm run build. Keep the default output directory. The portfolio requires no environment variables.

Keep the game assets and third-party licenses in public/game. Local recordings, QA screenshots, reference files and build caches are excluded from Git.
