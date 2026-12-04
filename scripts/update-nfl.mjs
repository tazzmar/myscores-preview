import { writeFile, rename } from "node:fs/promises";

const upstream = "https://github.com/nflverse/nflverse-data/releases/download/schedules/games.csv";
const response = await fetch(upstream, { signal: AbortSignal.timeout(20000) });
if (!response.ok) throw new Error("nflverse HTTP " + response.status);
const [header, ...rows] = (await response.text()).trim().split(/\r?\n/);
const columns = header.split(",");
const required = ["game_id", "season", "game_type", "gameday", "gametime", "away_team", "home_team", "away_score", "home_score"];
for (const field of required) {
  if (!columns.includes(field)) throw new Error("Missing nflverse field: " + field);
}
const season = new Date().getUTCFullYear();
const games = [];
for (const row of rows) {
  // Handle quoted commas and escaped quotes, including venue names.
  const cells = [...row.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)]
    .map(match => match[1]?.replaceAll('""', '"') ?? match[2]);
  const field = name => cells[columns.indexOf(name)];
  if (![season, season - 1].includes(Number(field("season")))) continue;
  const date = field("gameday");
  const away = field("away_team");
  const home = field("home_team");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !away || !home) continue;
  const points = name => /^\d+$/.test(field(name)) ? Number(field(name)) : null;
  const awayScore = points("away_score");
  const homeScore = points("home_score");
  games.push({
    id: field("game_id"), season: Number(field("season")), type: field("game_type"),
    date, time: field("gametime"), away, home, awayScore, homeScore,
    state: awayScore !== null && homeScore !== null ? "Final" : null
  });
}
if (games.length < 200) throw new Error("Incomplete NFL schedule");
const modified = Date.parse(response.headers.get("last-modified") ?? "");
const snapshot = {
  source: "nflverse", updatedAt: Number.isFinite(modified) ? new Date(modified).toISOString() : null,
  checkedAt: new Date().toISOString(), games
};
const output = new URL("../site/nfl.json", import.meta.url);
const temp = new URL("../site/nfl.json.tmp", import.meta.url);
await writeFile(temp, JSON.stringify(snapshot) + "\n");
await rename(temp, output);
console.log("Published " + games.length + " NFL records from nflverse");
