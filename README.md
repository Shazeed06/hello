# CoinMind

The redesigned site for [coinmind.in](https://coinmind.in/): finance calculators, guides, glossary and tools.
Built with Next.js 16, React 19 and Tailwind CSS 4, deployed to Cloudflare with OpenNext.

## Run it

```
npm install
npm run dev
```

## Build

```
npm run build:next   # Next.js build only
npm run build        # Next.js build plus the Cloudflare worker
npm run deploy:cf    # deploy
```

Build with the clock set to UTC (the `TZ=UTC` environment variable). Blog dates in the structured data
are worked out from the machine's time zone.

Settings the site reads are listed in `.env.example`. Never commit real keys.
