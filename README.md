# MyScores 2.0

[Public preview](https://tazzmar.github.io/myscores-preview/) · [Legacy Google Sites dashboard](https://sites.google.com/view/myscoresfftazz/home)

## Run locally

Use Node.js 22 or later. From this directory, run `npm start`, then open http://127.0.0.1:4173/ with the MyShadow Chrome launcher. Run `npm run refresh` to regenerate the local NFL snapshot. No dependencies or keys are required.

```powershell
& D:\TazzProjects\Open-MyShadowChrome.ps1 -Url 'http://127.0.0.1:4173/'
```

Select **OBS view** on an NFL game and use its URL in an OBS Browser Source. Set the source to about 460 × 220 and adjust to fit. It has a transparent outer background and follows the same NFL snapshot.

## Data and legacy coverage

- The NFL board uses the [nflverse schedule release](https://github.com/nflverse/nflverse-data/releases/tag/schedules) under [CC BY 4.0](https://github.com/nflverse/nflverse-data/blob/main/LICENSE.md). MyScores converts the schedule and final scores to a compact snapshot, records the upstream file timestamp and checks for a fresh snapshot each minute while visible. GitHub Actions is scheduled twice an hour. It can run later than scheduled. A failed upstream fetch leaves the existing Pages deployment available. Past kickoffs without final scores appear as **Awaiting result**.
- College football and men's basketball include official NCAA scoreboard links and [SportBusy's publisher widgets](https://www.sportbusy.com/widgets/). SportBusy controls the games, update cadence and states in its widgets. The native NFL board requires a permitted real-time feed to populate live and postponed states. The **Live Now** tab uses the provider's live widget.
- The dashboard displays the original horizontal [ScoreStream widget](https://scorestream.com/widgets/scoreboards/horz?userWidgetId=64887) beneath the sports navigation. The Ohio tab preserves the seven-division championship snapshot, manually curated from [OHSAA's public pairings and results](https://www.ohsaa.org/Sports-Tournaments/Football/Football-2026/2026-OHSAA-Football-Tournament-Coverage). GameDay Preps is a direct link, consistent with its [terms](https://gamedaypreps.com/terms.php).
- The Watch Guide links to Greenville-area lineups, official school streams, radio and state championship coverage. Providers supply their current listings and availability.
- Favorite teams and theme are saved per browser and site origin. NFL favorites filter the native board. The published legacy page identified its 365Scores panels by generic labels. The preview preserves the NFL, NCAA and team schedule/score destinations, but the exact team and widget configurations still need owner validation. College and high-school names can be saved, with scores available in the relevant source tabs.

## Hosting evaluation

- **GitHub Pages** is the preview host. The owner’s existing GitHub access supported a public repository and GitHub Actions deployment. Static assets and hosted refreshes let MyShadow stay offline. Pages has no server-side runtime for licensed feed credentials. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- **Cloudflare Pages** can serve the same `site/` directory using Direct Upload or Git integration. Pages Functions use the Workers quota. Automatic NFL snapshots would need a scheduled build or upload. [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- **Cloudflare Workers with static assets** is the stronger option if acceptance calls for an authenticated source. A Worker can hold the credential and cache provider requests behind access and rate limits. Static asset requests are free and unlimited under the documented asset-serving rules. Worker invocations have separate limits. No Cloudflare deployment credentials were configured in the project environment. [Workers asset billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
- **MyShadow** runs the prototype on loopback and supports Chrome/OBS testing. Public hosting here would depend on the machine staying online and require a separately configured public endpoint.

Keep Google Sites in use until the owner verifies team preferences, broadcast links and data coverage against the legacy dashboard.
